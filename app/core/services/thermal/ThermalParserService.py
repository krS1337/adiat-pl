import numpy as np
from helpers.MetaDataHelper import MetaDataHelper

from core.services.thermal.thermalParserServices.DjiThermalParserService import DjiThermalParserService
from core.services.thermal.thermalParserServices.FlirThermalParserService import FlirThermalParserService
from core.services.thermal.thermalParserServices.AutelThermalParserService import AutelThermalImageParser
from core.services.thermal.thermalParserServices.AutelRawThermalParserService import AutelRawThermalParser
import re
from core.services.LoggerService import LoggerService


class ThermalParserService:
    """Service for parsing thermal images from various camera models."""

    FLIR_MODELS = [
        'Flir b60',
        'FLIR E40',
        'FLIR T640',
        'FLIR',
        'FLIR AX8',
        'XT2',
        'XTR'
    ]

    SKYDIO_FLIR_MODELS = [
        'VT300-L_40IR',
        'VT300-Z_40IR'
    ]

    DJI_MODELS = [
        'ZH20T',
        'XT S',
        'MAVIC2-ENTERPRISE-ADVANCED',
        'ZH20N',
        'M3T',
        'M3TD',
        'M30T',
        'H30T',
        'M4T',
        'M4TD'
    ]

    AUTEL_MODELS = [
        'XL726',
        'XK729',
        'XL709',
        'XL801',
        'XL811',
        'XL807',  # EVO Max 4T (newer gimbal revision), files report Make 'AMODELX'
        'MODELX'
    ]

    # EXIF Make values written by Autel cameras. Newer EVO Max firmware writes
    # 'AMODELX' instead of 'Autel Robotics'.
    AUTEL_MAKES = ('AUTEL', 'AUTEL ROBOTICS', 'AMODELX', 'MODELX')
    # Autel camera model codes look like XL801, XK729, XT705 ...
    AUTEL_MODEL_PATTERN = re.compile(r'^X[KLT]\d{3}$')

    def __init__(self, dtype=np.float32):
        """
        Initialize the ThermalParserService.

        Args:
            dtype (type, optional): Data type for temperature arrays. Defaults to np.float32.
        """
        self.logger = LoggerService()
        self.dtype = dtype

    def _get_model_and_platform(self, meta_fields):
        """
        Determine the camera model and platform based on metadata.

        Args:
            meta_fields (dict): Dictionary of metadata key-value pairs.

        Returns:
            tuple[str, str]: Camera model name and platform ('FLIR', 'DJI', 'AUTEL', or 'None').
        """
        make = str(meta_fields.get('Make', '') or '').strip()
        exif_model = str(meta_fields.get('Model', '') or '').strip()
        camera_model = str(meta_fields.get('CameraModel', '') or '').strip()

        if make.upper() == 'SKYDIO' and exif_model in self.SKYDIO_FLIR_MODELS:
            return exif_model, 'FLIR'

        model_candidates = [model for model in (camera_model, exif_model) if model]

        # Normalize for easier matching
        camera_model = camera_model or exif_model
        cam_upper = camera_model.upper()

        # Explicit lists first
        for model in model_candidates:
            if model in self.FLIR_MODELS:
                return model, 'FLIR'
            elif model in self.DJI_MODELS:
                return model, 'DJI'
            elif model in self.AUTEL_MODELS:
                return model, 'AUTEL'

        # Fallback rules
        if "FLIR" in cam_upper or "BOSON" in cam_upper or "SKYDIO" in cam_upper:
            return camera_model, "FLIR"

        # Autel cameras not yet on the explicit list (e.g. new gimbal codes):
        # recognise them by EXIF Make or by the Autel model-code pattern.
        make_upper = make.upper()
        if make_upper in self.AUTEL_MAKES or 'AUTEL' in make_upper:
            return camera_model or make, 'AUTEL'
        for model in model_candidates:
            if self.AUTEL_MODEL_PATTERN.match(model.upper()):
                return model, 'AUTEL'

        return camera_model if camera_model else "Not Supported", "None"

    def parse_file(self, full_path: str, palette: str = "White Hot"):
        """
        Process a thermal image file and return the temperature data and visual representation.

        Args:
            full_path (str): Path to the thermal image file.
            palette (str, optional): Color palette for visual representation. Defaults to "White Hot".

        Returns:
            tuple[numpy.ndarray, list]: Temperature data as a numpy array and the visual representation as a list.

        Raises:
            Exception: If the image file is invalid or the camera model is not supported.
        """
        data = MetaDataHelper.get_meta_data_exiftool(full_path)
        return self.parse_file_with_metadata(full_path, data, palette)

    def parse_file_with_metadata(self, full_path: str, data: dict, palette: str = "White Hot"):
        """
        Same as parse_file(), but uses ExifTool metadata that was already read.

        Lets batch callers read metadata for many files in one ExifTool session.

        Args:
            full_path (str): Path to the thermal image file.
            data (dict): ExifTool metadata ('Group:Tag' -> value) for the file.
            palette (str, optional): Color palette for visual representation.

        Returns:
            tuple[numpy.ndarray, numpy.ndarray]: Temperatures (deg C) and visual image.

        Raises:
            Exception: If the image file is invalid or the camera model is not supported.
        """
        meta_fields = {k.split(':')[1].strip(): v for k, v in data.items() if ':' in k}
        # self.logger.debug(f"Meta fields: {meta_fields}")
        camera_model, platform = self._get_model_and_platform(meta_fields)
        assert camera_model != "Not Supported", "Camera Model is not supported"

        if platform == 'FLIR':
            kwargs = {name: float(meta_fields[key]) for name, key in [
                ('emissivity', 'Emissivity'),
                ('ir_window_transmission', 'IRWindowTransmission'),
                ('planck_r1', 'PlanckR1'),
                ('planck_b', 'PlanckB'),
                ('planck_f', 'PlanckF'),
                ('planck_o', 'PlanckO'),
                ('planck_r2', 'PlanckR2'),
                ('ata1', 'AtmosphericTransAlpha1'),
                ('ata2', 'AtmosphericTransAlpha2'),
                ('atb1', 'AtmosphericTransBeta1'),
                ('atb2', 'AtmosphericTransBeta2'),
                ('atx', 'AtmosphericTransX'),
            ] if key in meta_fields}

            for name, key in [
                    ('object_distance', 'ObjectDistance'),
                    ('atmospheric_temperature', 'AtmosphericTemperature'),
                    ('reflected_apparent_temperature', 'ReflectedApparentTemperature'),
                    ('ir_window_temperature', 'IRWindowTemperature'),
                    ('relative_humidity', 'RelativeHumidity'),
            ]:
                if key in meta_fields:
                    kwargs[name] = float(meta_fields[key])

            try:
                parser = FlirThermalParserService(self.dtype)
                temps = parser.temperatures(filepath_image=full_path, **kwargs)
                img = parser.image(temps, palette)
                return temps, img
            except Exception:
                raise Exception("Invalid image file")

        elif platform == 'DJI':
            assert 'ThermalData' in meta_fields, "Image does not contain thermal data"
            kwargs = {name: float(meta_fields[key]) for name, key in [
                ('object_distance', 'ObjectDistance'),
                ('relative_humidity', 'RelativeHumidity'),
                ('emissivity', 'Emissivity'),
                ('reflected_apparent_temperature', 'Reflection'),
            ] if key in meta_fields}

            if camera_model not in ['M30T', 'M3T', 'M4T']:
                kwargs['image_height'] = int(meta_fields['ImageHeight'])
                kwargs['image_width'] = int(meta_fields['ImageWidth'])
            if 'emissivity' in kwargs:
                kwargs['emissivity'] /= 100
            if camera_model in ['MAVIC2-ENTERPRISE-ADVANCED', 'ZH20N', 'M3T', 'M30T', 'H30T', 'M3TD', 'M4T', 'M4TD']:
                kwargs['m2ea_mode'] = True

            try:
                parser = DjiThermalParserService(self.dtype)
                temps = parser.temperatures(filepath_image=full_path, **kwargs)
                img = parser.image(full_path, palette)
                return temps, img
            except Exception:
                raise Exception("Invalid image file")

        elif platform == 'AUTEL':
            return self._parse_autel(full_path, meta_fields, camera_model, palette)

        # Previously this fell through and returned None, which surfaced in the
        # GUI as the cryptic "cannot unpack non-iterable NoneType object".
        raise Exception(
            f"Camera model '{camera_model}' is not supported for thermal analysis"
        )

    def _parse_autel(self, full_path, meta_fields, camera_model, palette):
        """
        Parse an Autel radiometric JPEG.

        Tries Autel's SDK (AutelBridge.dll) first. If the SDK is unavailable,
        rejects the file or returns implausible values (seen with the XL807
        gimbal of the EVO Max 4T), falls back to reading the raw 16-bit block
        Autel appends after the JPEG data.

        Args:
            full_path (str): Image path.
            meta_fields (dict): Flattened ExifTool metadata.
            camera_model (str): Detected camera model code.
            palette (str): Color palette for the visual image.

        Returns:
            tuple[numpy.ndarray, numpy.ndarray]: Temperatures (deg C) and visual image.
        """
        image_height = int(meta_fields.get('ImageHeight') or 512)
        image_width = int(meta_fields.get('ImageWidth') or 640)

        temps = None
        sdk_error = None
        try:
            parser = AutelThermalImageParser(self.dtype)
            temps = parser.temperatures(filepath_image=full_path,
                                        image_height=image_height, image_width=image_width)
            if temps is not None and not AutelRawThermalParser.is_plausible(temps):
                sdk_error = "SDK returned implausible temperatures"
                temps = None
        except Exception as e:
            sdk_error = str(e)
            temps = None

        if temps is None:
            try:
                temps = AutelRawThermalParser(self.dtype).temperatures(
                    full_path, image_height=image_height, image_width=image_width)
            except Exception as raw_error:
                self.logger.warning(
                    f"Autel thermal parse failed for {full_path} (model {camera_model}): "
                    f"SDK: {sdk_error or 'no data'}; raw block: {raw_error}")
                raise Exception(f"Invalid image file ({raw_error})")
            self.logger.info(
                f"Autel SDK could not read {full_path} (model {camera_model}, {sdk_error or 'no data'}); "
                f"used raw radiometric block instead")

        img = AutelThermalImageParser.image(temps, palette)
        return temps.astype(self.dtype, copy=False), img
