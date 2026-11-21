import io
import struct
import numpy as np
import piexif
from PIL import Image

from core.services.thermal.TermoAnalizaExportService import TermoAnalizaExportService


def _build_synthetic_autel_irx(
    path,
    base_temp_c=8.0,
    hotspot_temp_c=16.0,
    hotspot_rect=(200, 212, 300, 312),
    lat_deg=52.054829,
    lon_deg=20.440892,
    lrf_dist=96.2,
    pitch_deg=-55.1,
    yaw_deg=118.4,
):
    """Tworzy syntetyczny plik JPEG Autel IRX z blokiem XMP, EXIF GPS i 640x512 uint16."""
    w, h = TermoAnalizaExportService.DEFAULT_SIZE
    buf = io.BytesIO()
    exif_dict = {
        "0th": {
            piexif.ImageIFD.Make: b"AMODELX",
            piexif.ImageIFD.Model: b"XL807",
        },
        "GPS": {
            piexif.GPSIFD.GPSLatitudeRef: b"N",
            piexif.GPSIFD.GPSLatitude: ((52, 1), (3, 1), (173844, 10000)),
            piexif.GPSIFD.GPSLongitudeRef: b"E",
            piexif.GPSIFD.GPSLongitude: ((20, 1), (26, 1), (272112, 10000)),
            piexif.GPSIFD.GPSAltitude: (1831, 10),
        },
    }
    exif_bytes = piexif.dump(exif_dict)
    Image.new("RGB", (w, h), (80, 80, 80)).save(buf, format="JPEG", exif=exif_bytes)
    jpeg_bytes = buf.getvalue()

    xmp_xml = (
        f'<x:xmpmeta><rdf:Description Camera:Pitch="{pitch_deg}" Camera:Yaw="{yaw_deg}" '
        f'Camera:LRFTargetDistance="{lrf_dist}" '
        f'Camera:PerspectiveFocalLength="9.1" '
        f'Camera:AboveGroundAltitude="180.0" /></x:xmpmeta>'
    ).encode("utf-8")

    header = bytearray(506)
    header[:13] = b"IR_INFO_START"
    header[17:22] = b"XL807"

    rng = np.random.default_rng(42)
    noise = rng.normal(0.0, 0.3, size=(h, w))
    temps_c = np.full((h, w), base_temp_c, dtype=np.float64) + noise
    y0, y1, x0, x1 = hotspot_rect
    temps_c[y0:y1, x0:x1] = hotspot_temp_c

    arr = np.round((temps_c + 273.15) * 10.0).astype("<u2")

    com_len = len(xmp_xml) + 2
    com_seg = b"\xff\xfe" + struct.pack(">H", com_len) + xmp_xml
    full_jpeg = jpeg_bytes[:-2] + com_seg + b"\xff\xd9"

    with open(path, "wb") as fh:
        fh.write(full_jpeg)
        fh.write(bytes(header))
        fh.write(arr.tobytes())


def test_termo_analiza_export_service_generates_csv_kml_and_png(tmp_path):
    """TermoAnalizaExportService generuje anomalie.csv, anomalie.kml, zbiorcze.csv, zbiorcze.kml i *_anomalie.png."""
    img1 = tmp_path / "IRX_0001.JPG"
    img2 = tmp_path / "IRX_0002.JPG"
    _build_synthetic_autel_irx(str(img1))
    _build_synthetic_autel_irx(str(img2))

    out_dir = tmp_path / "ADIAT_Results" / "TermoAnaliza"
    service = TermoAnalizaExportService()

    messages = []
    summary = service.export_for_files([str(img1), str(img2)], str(out_dir), msg_callback=messages.append)

    assert summary["processed"] == 2
    assert summary["skipped"] == 0
    assert summary["hits"] >= 2
    assert summary["clusters"] >= 1

    assert (out_dir / "anomalie.csv").is_file()
    assert (out_dir / "anomalie.kml").is_file()
    assert (out_dir / "zbiorcze.csv").is_file()
    assert (out_dir / "zbiorcze.kml").is_file()
    assert (out_dir / "IRX_0001_anomalie.png").is_file()
    assert (out_dir / "IRX_0002_anomalie.png").is_file()

    csv_text = (out_dir / "anomalie.csv").read_text(encoding="utf-8-sig")
    assert "plik;nr;szerokosc;dlugosc;temp_max_C;dT_K;pole_px;px;py" in csv_text
    assert "IRX_0001.JPG" in csv_text

    zbiorcze_text = (out_dir / "zbiorcze.csv").read_text(encoding="utf-8-sig")
    assert "miejsce;kategoria;szerokosc;dlugosc;liczba_zdjec" in zbiorcze_text
    assert any("TermoAnaliza: zapisano raporty" in m for m in messages)


def test_termo_analiza_export_service_skips_non_autel_files(tmp_path):
    """Pliki bez bloku IR_INFO_START (np. inne kamery) sa pomijane z komunikatem i nie rzucaja wyjatku."""
    other_jpg = tmp_path / "DJI_0001.JPG"
    buf = io.BytesIO()
    Image.new("RGB", (64, 64), (10, 20, 30)).save(buf, format="JPEG")
    other_jpg.write_bytes(buf.getvalue())

    out_dir = tmp_path / "TermoAnaliza"
    messages = []
    summary = TermoAnalizaExportService().export_for_files([str(other_jpg)], str(out_dir), msg_callback=messages.append)

    assert summary["processed"] == 0
    assert summary["skipped"] == 1
    assert any("TermoAnaliza: pominięto 1" in m for m in messages)
