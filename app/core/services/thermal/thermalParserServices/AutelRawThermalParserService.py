"""Fallback reader for the raw radiometric block of Autel thermal JPEGs.

Autel appends, after the JPEG EOI marker, a small ``IR_INFO_START`` header
followed by the full-resolution sensor frame as little-endian uint16. The
values are in units of 0.1 K (observed: 2747..2881 for a 1.5..15 deg C forest
scene). The scale is inferred from data, not confirmed by Autel documentation,
so the SDK (AutelBridge.dll) stays the primary path and this reader is only
used when the SDK cannot decode the file.
"""
import os

import numpy as np


class AutelRawThermalParser:
    """Reads temperatures straight from the radiometric block of an Autel JPEG."""

    KELVIN_OFFSET = 273.15
    COUNTS_PER_KELVIN = 10.0   # 0.1 K per count
    HEADER_MARKER = b'IR_INFO_START'
    # Plausible scene range (deg C) used to reject mis-scaled data.
    MIN_PLAUSIBLE_C = -60.0
    MAX_PLAUSIBLE_C = 1500.0

    def __init__(self, dtype=np.float32):
        """
        Args:
            dtype (type, optional): Output dtype for the temperature array.
        """
        self._dtype = dtype

    @classmethod
    def is_plausible(cls, temps) -> bool:
        """
        Check that a temperature array looks like real data.

        Args:
            temps (np.ndarray): Temperatures in deg C.

        Returns:
            bool: False for empty, non-finite or all-constant implausible data.
        """
        if temps is None or temps.size == 0 or not np.all(np.isfinite(temps)):
            return False
        return bool(temps.min() >= cls.MIN_PLAUSIBLE_C and temps.max() <= cls.MAX_PLAUSIBLE_C
                    and temps.max() > cls.MIN_PLAUSIBLE_C)

    def temperatures(self, filepath_image: str, image_height: int = 512, image_width: int = 640):
        """
        Extract temperatures (deg C) from the trailing raw block.

        Args:
            filepath_image (str): Path to the Autel thermal JPEG.
            image_height (int): Sensor height in pixels.
            image_width (int): Sensor width in pixels.

        Returns:
            np.ndarray: 2D temperature array in deg C.

        Raises:
            ValueError: If the file has no usable raw block.
        """
        with open(filepath_image, 'rb') as f:
            data = f.read()
        eoi = data.rfind(b'\xff\xd9')
        if eoi < 0:
            raise ValueError("not a JPEG (no EOI marker)")
        tail = data[eoi + 2:]
        need = image_width * image_height * 2
        if len(tail) < need:
            raise ValueError(
                f"no radiometric block after JPEG data ({len(tail)} bytes, need {need}); "
                f"file was probably re-saved and lost its thermal data")
        # The raw frame is the last width*height*2 bytes; whatever precedes it is the header.
        raw = np.frombuffer(tail[len(tail) - need:], dtype='<u2').reshape(image_height, image_width)
        temps = raw.astype(np.float32) / self.COUNTS_PER_KELVIN - self.KELVIN_OFFSET
        if not self.is_plausible(temps):
            raise ValueError(f"raw block gives implausible temperatures ({temps.min():.1f}..{temps.max():.1f} C)")
        return temps.astype(self._dtype, copy=False)

    @staticmethod
    def read_header(filepath_image: str) -> str:
        """
        Return the printable ASCII of the IR_INFO header (model, serial, time), for diagnostics.

        Args:
            filepath_image (str): Path to the Autel thermal JPEG.

        Returns:
            str: Header text, or '' if absent.
        """
        size = os.path.getsize(filepath_image)
        with open(filepath_image, 'rb') as f:
            data = f.read(size)
        i = data.rfind(AutelRawThermalParser.HEADER_MARKER)
        if i < 0:
            return ''
        chunk = data[i:i + 236]
        return ''.join(chr(c) if 32 <= c < 127 else ' ' for c in chunk).strip()
