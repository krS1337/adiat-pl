"""
Comprehensive tests for ThermalParserService and AutelRawThermalParser.

Tests thermal image parsing, Autel XL807/AMODELX recognition, raw radiometric
block extraction, and unsupported model error handling.
"""

import io
import os
import tempfile
from unittest.mock import MagicMock, patch

import numpy as np
import pytest
from PIL import Image

from core.services.thermal.ThermalParserService import ThermalParserService
from core.services.thermal.thermalParserServices.AutelRawThermalParserService import (
    AutelRawThermalParser,
)


def _create_synthetic_autel_irx_jpeg(path, temps_c=None, width=640, height=512):
    """Tworzy syntetyczny plik JPEG (PIL) z doklejonym blokiem IR_INFO_START i 640x512 uint16."""
    buf = io.BytesIO()
    img = Image.fromarray(np.zeros((height, width, 3), dtype=np.uint8), mode="RGB")
    img.save(buf, format="JPEG", quality=85)
    jpeg_bytes = buf.getvalue()

    header = bytearray(506)
    header[:13] = b"IR_INFO_START"
    header[17:22] = b"XL807"
    header[41:45] = b"V2.1"

    if temps_c is None:
        temps_c = np.full((height, width), 20.0, dtype=np.float32)
        temps_c[100:120, 200:220] = 35.0

    raw_deci_k = np.round((temps_c + 273.15) * 10.0).astype("<u2")
    with open(path, "wb") as fh:
        fh.write(jpeg_bytes)
        fh.write(bytes(header))
        fh.write(raw_deci_k.tobytes())


@pytest.fixture
def thermal_parser_service():
    """Fixture providing a ThermalParserService instance."""
    return ThermalParserService(dtype=np.float32)


def test_thermal_parser_service_initialization(thermal_parser_service):
    """Test ThermalParserService initialization."""
    assert thermal_parser_service is not None


@pytest.mark.parametrize("model", ["VT300-L_40IR", "VT300-Z_40IR"])
def test_skydio_x10d_thermal_model_routes_to_flir(thermal_parser_service, model):
    metadata = {
        "Make": "Skydio",
        "Model": model,
        "CameraModel": "Logo image",
    }

    camera_model, platform = thermal_parser_service._get_model_and_platform(metadata)

    assert camera_model == model
    assert platform == "FLIR"


def test_autel_evo_max_4t_xl807_amodelx_routes_to_autel(thermal_parser_service):
    """Test _get_model_and_platform for Make=AMODELX and Model=XL807."""
    metadata = {
        "Make": "AMODELX",
        "Model": "XL807",
    }
    camera_model, platform = thermal_parser_service._get_model_and_platform(metadata)
    assert camera_model == "XL807"
    assert platform == "AUTEL"


@pytest.mark.parametrize(
    "metadata,expected_model",
    [
        ({"Make": "AMODELX", "Model": "XL999"}, "XL999"),
        ({"Make": "Autel Robotics", "Model": "CustomIR"}, "CustomIR"),
        ({"Make": "UnknownMake", "Model": "XT705"}, "XT705"),
    ],
)
def test_autel_fallback_make_and_pattern_recognition(
    thermal_parser_service, metadata, expected_model
):
    """Test fallback recognition for Autel Make values and X[KLT]ddd model codes."""
    camera_model, platform = thermal_parser_service._get_model_and_platform(metadata)
    assert camera_model == expected_model
    assert platform == "AUTEL"


def test_unsupported_camera_model_raises_clear_exception(thermal_parser_service):
    """Test that an unsupported camera model raises a clear Exception instead of returning None."""
    with pytest.raises(Exception, match="not supported"):
        thermal_parser_service.parse_file_with_metadata(
            "dummy.jpg",
            {"EXIF:Make": "Canon", "EXIF:Model": "EOS 5DS R"},
        )

    with pytest.raises(AssertionError, match="Camera Model is not supported"):
        thermal_parser_service.parse_file_with_metadata(
            "dummy.jpg",
            {"EXIF:Make": "Unknown"},
        )


def test_autel_raw_thermal_parser_on_synthetic_jpeg(tmp_path):
    """Test AutelRawThermalParser on a synthetic JPEG with IR_INFO_START + 640x512 uint16."""
    img_path = tmp_path / "synthetic_irx.jpg"
    expected = np.linspace(5.0, 40.0, 640 * 512, dtype=np.float32).reshape((512, 640))
    _create_synthetic_autel_irx_jpeg(img_path, temps_c=expected)

    parser = AutelRawThermalParser(dtype=np.float32)
    temps = parser.temperatures(str(img_path), image_height=512, image_width=640)

    assert temps.shape == (512, 640)
    assert temps.dtype == np.float32
    assert AutelRawThermalParser.is_plausible(temps) is True
    np.testing.assert_allclose(temps, expected, atol=0.1)

    header = AutelRawThermalParser.read_header(str(img_path))
    assert header is not None
    assert "IR_INFO_START" in header
    assert "XL807" in header


def test_autel_raw_thermal_parser_rejects_non_radiometric_jpeg(tmp_path):
    """Plain JPEG without trailing radiometric block raises ValueError."""
    img_path = tmp_path / "plain.jpg"
    img = Image.fromarray(np.zeros((100, 100, 3), dtype=np.uint8), mode="RGB")
    img.save(img_path, format="JPEG")

    parser = AutelRawThermalParser(dtype=np.float32)
    with pytest.raises(ValueError):
        parser.temperatures(str(img_path))


def test_parse_file_autel_falls_back_to_raw_parser_when_sdk_fails(tmp_path):
    """When AutelBridge SDK raises or returns None, ThermalParserService uses AutelRawThermalParser."""
    img_path = tmp_path / "IRX_0001.JPG"
    _create_synthetic_autel_irx_jpeg(img_path)

    metadata = {
        "EXIF:Make": "AMODELX",
        "EXIF:Model": "XL807",
        "EXIF:ImageWidth": 640,
        "EXIF:ImageHeight": 512,
    }

    with patch(
        "core.services.thermal.ThermalParserService.AutelThermalImageParser.temperatures",
        return_value=None,
    ):
        svc = ThermalParserService(dtype=np.float32)
        temps, visual = svc.parse_file_with_metadata(str(img_path), metadata)

    assert temps.shape == (512, 640)
    assert visual.shape == (512, 640, 3)
    assert float(temps.max()) == pytest.approx(35.0, abs=0.1)


def test_parse_file_uses_flir_for_skydio_x10d_thermal():
    temperature = np.ones((512, 640), dtype=np.float32) * 25.0
    visual = np.zeros((512, 640, 3), dtype=np.uint8)
    metadata = {
        "EXIF:Make": "Skydio",
        "EXIF:Model": "VT300-Z_40IR",
        "FLIR:CameraModel": "Logo image",
    }

    with patch(
        "core.services.thermal.ThermalParserService.MetaDataHelper.get_meta_data_exiftool",
        return_value=metadata,
    ), patch("core.services.thermal.ThermalParserService.FlirThermalParserService") as MockFlir:
        mock_parser = MagicMock()
        mock_parser.temperatures.return_value = temperature
        mock_parser.image.return_value = visual
        MockFlir.return_value = mock_parser

        parsed_temperature, parsed_visual = ThermalParserService(dtype=np.float32).parse_file(
            "skydio.jpg"
        )

    mock_parser.temperatures.assert_called_once_with(filepath_image="skydio.jpg")
    mock_parser.image.assert_called_once_with(temperature, "White Hot")
    assert parsed_temperature is temperature
    assert parsed_visual is visual


def test_metadata_helper_autel_amodelx_xmp_attributes_and_nan_safety():
    """MetaDataHelper.get_drone_xmp_attribute handles AMODELX Camera:* fields and NaN cells without TypeError."""
    from helpers.MetaDataHelper import MetaDataHelper

    xmp_data = {
        "Camera:Yaw": "168.69",
        "Camera:Pitch": "-46.9",
        "Camera:Roll": "0.0",
        "Camera:LRFTargetDistance": "88.5",
        "Camera:AboveGroundAltitude": "183.1",
    }
    assert MetaDataHelper.get_drone_xmp_attribute("Gimbal Yaw", "AMODELX", xmp_data) == "168.69"
    assert MetaDataHelper.get_drone_xmp_attribute("Gimbal Pitch", "AMODELX", xmp_data) == "-46.9"
    assert MetaDataHelper.get_drone_xmp_attribute("LRF Target Distance", "AMODELX", xmp_data) == "88.5"
    assert MetaDataHelper.get_drone_xmp_attribute("AGL", "AMODELX", xmp_data) == "183.1"
    # Attribute with an empty cell in xmp.csv must return None cleanly, never raise TypeError on NaN
    assert MetaDataHelper.get_drone_xmp_attribute("Surveying Mode", "AMODELX", xmp_data) is None
