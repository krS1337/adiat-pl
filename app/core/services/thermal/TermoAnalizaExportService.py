import csv
import math
import re
from pathlib import Path

import numpy as np
import piexif
from PIL import Image, ImageDraw

from core.services.LoggerService import LoggerService
from core.services.thermal.ThermalParserService import ThermalParserService
from core.services.thermal.thermalParserServices.AutelRawThermalParserService import (
    AutelRawThermalParser,
)
from core.services.thermal.thermalParserServices.DjiThermalParserService import (
    DjiThermalParserService,
)


class TermoAnalizaExportService:
    """Generuje raporty TermoAnaliza (CSV, KML, PNG) dla zdjęć termowizyjnych Autel i DJI.

    Odwzorowuje algorytm detekcji anomalii lokalnego kontrastu termicznego (61x61),
    rzutowania na ziemię z uwzględnieniem dalmierza LRF i kątów gimbala oraz
    grupowania przestrzennego trafień z wielu zdjęć w miejsca (klastry).
    """

    DEFAULT_SENSOR_MM = (7.68, 6.144)
    DEFAULT_FOCAL_MM = 9.1
    DEFAULT_SIZE = (640, 512)

    STYLE_KML = (
        ('c', 'ff0000ff'),
        ('p', 'ff0080ff'),
        ('z', 'ff00ffff'),
        ('s', 'ffa0a0a0'),
    )

    def __init__(
        self,
        dt_min=3.0,
        t_min=7.0,
        a_min=6,
        a_max=400,
        h_reczna=None,
        promien_m=6.0,
        top_n=0,
        prog_slaby=4.5,
        okno=61,
        generate_png=True,
    ):
        """Inicjalizuje serwis eksportu TermoAnaliza.

        Args:
            dt_min (float): Minimalna nadwyżka temperatury nad tłem [K].
            t_min (float): Minimalna temperatura bezwzględna [°C].
            a_min (int): Minimalne pole anomalii [px].
            a_max (int): Maksymalne pole anomalii [px].
            h_reczna (float | None): Ręcznie zadana wysokość AGL [m] (opcjonalnie).
            promien_m (float): Promień łączenia trafień z różnych zdjęć [m].
            top_n (int): Limit najmocniejszych miejsc w raporcie zbiorczym (0 = wszystkie).
            prog_slaby (float): Próg dT [K] poniżej którego klaster ma kategorię 'do sprawdzenia'.
            okno (int): Rozmiar okna tła ruchomej średniej [px].
            generate_png (bool): Czy zapisywać obrazy *_anomalie.png.
        """
        self.logger = LoggerService()
        self.dt_min = dt_min
        self.t_min = t_min
        self.a_min = a_min
        self.a_max = a_max
        self.h_reczna = h_reczna
        self.promien_m = promien_m
        self.top_n = top_n
        self.prog_slaby = prog_slaby
        self.okno = okno
        self.generate_png = generate_png

    @classmethod
    def _style_xml(cls):
        return ''.join(
            f'<Style id="{st}"><IconStyle><color>{kol}</color><scale>1.2</scale>'
            f'<Icon><href>http://maps.google.com/mapfiles/kml/shapes/placemark_circle.png</href></Icon>'
            f'</IconStyle><LabelStyle><scale>0.9</scale></LabelStyle></Style>'
            for st, kol in cls.STYLE_KML
        )

    @staticmethod
    def _dms_to_deg(val, ref):
        """Konwertuje krotkę EXIF DMS na stopnie dziesiętne."""
        d = val[0][0] / val[0][1]
        m = val[1][0] / val[1][1]
        s = val[2][0] / val[2][1]
        sign = -1 if ref in (b'S', b'W', 'S', 'W') else 1
        return sign * (d + m / 60.0 + s / 3600.0)

    @classmethod
    def is_autel_image(cls, file_path):
        """Sprawdza na podstawie EXIF/XMP czy plik pochodzi z kamery Autel.

        Args:
            file_path (str | Path): Ścieżka do pliku obrazu.

        Returns:
            bool: True jeśli zdjęcie pochodzi z drona Autel.
        """
        try:
            exif_dict = piexif.load(str(file_path))
            zeroth = exif_dict.get('0th', {})
            make_raw = zeroth.get(piexif.ImageIFD.Make, b'')
            model_raw = zeroth.get(piexif.ImageIFD.Model, b'')
            make = (
                make_raw.decode('utf-8', 'ignore').strip().rstrip('\x00')
                if isinstance(make_raw, bytes)
                else str(make_raw or '')
            )
            model = (
                model_raw.decode('utf-8', 'ignore').strip().rstrip('\x00')
                if isinstance(model_raw, bytes)
                else str(model_raw or '')
            )
            _, platform = ThermalParserService()._get_model_and_platform({'Make': make, 'Model': model})
            if platform == 'AUTEL':
                return True
        except Exception:
            pass

        try:
            with open(file_path, 'rb') as fh:
                head = fh.read(65536)
            if b'IR_INFO_START' in head or b'AMODELX' in head or b'Autel' in head:
                return True
        except Exception:
            pass
        return False

    @classmethod
    def is_dji_image(cls, file_path):
        """Sprawdza na podstawie EXIF/XMP czy plik pochodzi z kamery termowizyjnej DJI."""
        try:
            with open(file_path, 'rb') as fh:
                head = fh.read(65536)
            if b'drone-dji:' in head or b'http://www.dji.com/drone-dji/' in head:
                return True
        except Exception:
            pass

        try:
            exif_dict = piexif.load(str(file_path))
            zeroth = exif_dict.get('0th', {})
            make_raw = zeroth.get(piexif.ImageIFD.Make, b'')
            model_raw = zeroth.get(piexif.ImageIFD.Model, b'')
            make = (
                make_raw.decode('utf-8', 'ignore').strip().rstrip('\x00')
                if isinstance(make_raw, bytes)
                else str(make_raw or '')
            )
            model = (
                model_raw.decode('utf-8', 'ignore').strip().rstrip('\x00')
                if isinstance(model_raw, bytes)
                else str(model_raw or '')
            )
            _, platform = ThermalParserService()._get_model_and_platform({'Make': make, 'Model': model})
            if platform == 'DJI':
                return True
        except Exception:
            pass
        return False

    @classmethod
    def _wyciagnij_meta(cls, path, data_bytes):
        """Odczytuje pozycję GPS, wysokość AGL, kąty gimbala i parametry optyki z EXIF/XMP."""
        meta = {
            'lat': None,
            'lon': None,
            'alt': None,
            'yaw': 0.0,
            'pitch': -90.0,
            'lrf': None,
            'agl': None,
            'f': cls.DEFAULT_FOCAL_MM,
            'sens': cls.DEFAULT_SENSOR_MM,
            'model': '',
        }

        try:
            exif_all = piexif.load(str(path))
            ex = exif_all.get('GPS', {})
            if piexif.GPSIFD.GPSLatitude in ex and piexif.GPSIFD.GPSLongitude in ex:
                meta['lat'] = cls._dms_to_deg(
                    ex[piexif.GPSIFD.GPSLatitude],
                    ex.get(piexif.GPSIFD.GPSLatitudeRef, b'N'),
                )
                meta['lon'] = cls._dms_to_deg(
                    ex[piexif.GPSIFD.GPSLongitude],
                    ex.get(piexif.GPSIFD.GPSLongitudeRef, b'E'),
                )
            if piexif.GPSIFD.GPSAltitude in ex:
                a = ex[piexif.GPSIFD.GPSAltitude]
                meta['alt'] = a[0] / a[1]
            model_raw = exif_all.get('0th', {}).get(piexif.ImageIFD.Model, b'')
            if model_raw:
                meta['model'] = (
                    model_raw.decode('utf-8', 'ignore').strip().rstrip('\x00')
                    if isinstance(model_raw, bytes)
                    else str(model_raw)
                )
        except Exception:
            pass

        m = re.search(rb'<x:xmpmeta.*?</x:xmpmeta>', data_bytes, re.S)
        if m:
            x = m.group(0).decode('utf-8', 'ignore')

            def getter(k):
                return re.search(rf'{k}="([^"]+)"', x) or re.search(rf'<{k}>([^<]+)</{k}>', x)

            for k, dst in (
                ('Camera:Yaw', 'yaw'),
                ('Camera:Pitch', 'pitch'),
                ('Camera:LRFTargetDistance', 'lrf'),
                ('Camera:PerspectiveFocalLength', 'f'),
                ('Camera:AboveGroundAltitude', 'agl'),
                ('drone-dji:GimbalYawDegree', 'yaw'),
                ('drone-dji:GimbalPitchDegree', 'pitch'),
                ('drone-dji:LRFTargetDistance', 'lrf'),
                ('drone-dji:RelativeAltitude', 'agl'),
            ):
                r = getter(k)
                if r:
                    try:
                        meta[dst] = float(r.group(1))
                    except ValueError:
                        pass

            # Fallback GPS z XMP (częste w plikach DJI R-JPEG)
            if meta['lat'] is None or meta['lon'] is None:
                for lat_k, lon_k in (('drone-dji:GpsLatitude', 'drone-dji:GpsLongitude'),):
                    rlat = getter(lat_k)
                    rlon = getter(lon_k)
                    if rlat and rlon:
                        try:
                            meta['lat'] = float(rlat.group(1))
                            meta['lon'] = float(rlon.group(1))
                        except ValueError:
                            pass

            pp = getter('Camera:PrincipalPoint')
            if pp:
                try:
                    px, py = [float(v) for v in pp.group(1).split(',')]
                    if px > 0 and py > 0:
                        meta['sens'] = (px * 2.0, py * 2.0)
                except ValueError:
                    pass

            if not meta['model']:
                rmod = getter('tiff:Model')
                if rmod:
                    meta['model'] = rmod.group(1).strip()

        return meta

    @classmethod
    def _czytaj_dji(cls, path, data_bytes):
        """Odczytuje macierz temperatur [°C] oraz metadane ze zdjęcia DJI R-JPEG (w tym M4T 1280x1024)."""
        p = Path(path)
        meta = cls._wyciagnij_meta(p, data_bytes)
        model_up = meta.get('model', '').upper()
        m2ea_mode = model_up in (
            'MAVIC2-ENTERPRISE-ADVANCED', 'ZH20N', 'M3T', 'M30T', 'H30T', 'M3TD', 'M4T', 'M4TD'
        ) or model_up.startswith('M4T')
        if model_up in ('M4T', 'M4TD', 'M30T', 'H30T', 'ZH20N') and meta['f'] == cls.DEFAULT_FOCAL_MM:
            meta['f'] = 13.0

        try:
            with Image.open(p) as im:
                img_size = im.size  # (width, height)
        except Exception:
            img_size = cls.DEFAULT_SIZE

        kandydaci = []
        for s in (img_size, cls.DEFAULT_SIZE):
            if s not in kandydaci:
                kandydaci.append(s)

        try:
            parser = DjiThermalParserService(dtype=np.float64)
        except Exception:
            return None

        temps = None
        for w_try, h_try in kandydaci:
            try:
                # DjiThermalParserService obsługuje float32 / int16 — konwertujemy wynik do float64
                parser_f32 = parser if parser._dtype == np.float32 else DjiThermalParserService(dtype=np.float32)
                arr = parser_f32.temperatures(
                    filepath_image=str(p),
                    image_height=int(h_try),
                    image_width=int(w_try),
                    m2ea_mode=m2ea_mode,
                )
                if arr is not None:
                    temps = arr.astype(np.float64)
                    break
            except Exception:
                continue

        if temps is None:
            return None
        return temps, meta

    @classmethod
    def czytaj(cls, path, size=DEFAULT_SIZE):
        """Wczytuje macierz temperatur [°C] oraz metadane orientacji i GPS z pliku Autel lub DJI.

        Args:
            path (str | Path): Ścieżka do pliku JPG.
            size (tuple[int, int]): Wymiary macierzy termicznej (szerokość, wysokość) dla plików Autel.

        Returns:
            tuple[np.ndarray, dict] | None: Para (macierz_T, meta) lub None gdy plik nie zawiera danych IR.
        """
        w, h = size
        need = w * h * 2
        p = Path(path)
        if not p.is_file():
            return None

        d = p.read_bytes()
        if cls.is_dji_image(p) and not cls.is_autel_image(p):
            return cls._czytaj_dji(p, d)

        temps = None
        if len(d) >= need + 1000:
            raw = np.frombuffer(d[-need:], '<u2').reshape(h, w)
            if 1500 <= int(raw.min()) and int(raw.max()) <= 6000:
                temps = raw.astype(np.float64) * 0.1 - 273.15

        if temps is None:
            try:
                parsed = AutelRawThermalParser(dtype=np.float64).temperatures(
                    str(p), image_height=h, image_width=w
                )
                temps = parsed.astype(np.float64)
            except Exception:
                return None

        meta = cls._wyciagnij_meta(p, d)
        return temps, meta

    @staticmethod
    def box_mean(a, k):
        """Oblicza średnią ruchomą w oknie k x k z odbiciem brzegowym (reflect)."""
        r = k // 2
        p = np.pad(a, r, mode='reflect')
        s = np.pad(p, ((1, 0), (1, 0)), mode='constant').cumsum(0).cumsum(1)
        return (s[k:, k:] - s[:-k, k:] - s[k:, :-k] + s[:-k, :-k]) / (k * k)

    @staticmethod
    def box_max(m, k):
        """Dylatacja maski logicznej oknem k x k."""
        r = k // 2
        p = np.pad(m, r, mode='constant')
        H, W = m.shape
        out = np.zeros_like(m, dtype=bool)
        for dy in range(k):
            for dx in range(k):
                out |= p[dy:dy + H, dx:dx + W]
        return out

    @staticmethod
    def label(m):
        """Etykietuje 8-spójne składowe maski logicznej w kolejności wierszowej."""
        H, W = m.shape
        lab = np.zeros((H, W), np.int32)
        ys, xs = np.nonzero(m)
        cid = 0
        for y0, x0 in zip(ys, xs):
            if lab[y0, x0]:
                continue
            cid += 1
            stack = [(int(y0), int(x0))]
            lab[y0, x0] = cid
            while stack:
                y, x = stack.pop()
                for ny in (y - 1, y, y + 1):
                    if 0 <= ny < H:
                        for nx in (x - 1, x, x + 1):
                            if 0 <= nx < W and m[ny, nx] and not lab[ny, nx]:
                                lab[ny, nx] = cid
                                stack.append((ny, nx))
        return lab, cid

    def analizuj(self, temps):
        """Wykrywa anomalie termiczne na pojedynczej macierzy temperatur.

        Args:
            temps (np.ndarray): Macierz temperatur w °C.

        Returns:
            list[dict]: Lista wykrytych anomalii posortowana malejąco po dT.
        """
        bg = self.box_mean(temps, self.okno)
        delta = temps - bg
        m = (delta > self.dt_min) & (temps > self.t_min)
        lab, n = self.label(self.box_max(m, 5))
        wyn = []
        for i in range(1, n + 1):
            sel = (lab == i) & m
            a = int(sel.sum())
            if a < self.a_min or a > self.a_max:
                continue
            yy, xx = np.nonzero(sel)
            wyn.append(
                dict(
                    u=float(xx.mean()),
                    v=float(yy.mean()),
                    area=a,
                    tmax=float(temps[sel].max()),
                    dT=float(delta[sel].max()),
                )
            )
        wyn.sort(key=lambda r: -r['dT'])
        return wyn

    @staticmethod
    def rzut(meta, size, h_agl):
        """Zwraca funkcję rzutującą piksel (u, v) na współrzędne (lat, lon).

        Args:
            meta (dict): Słownik metadanych kamery i GPS.
            size (tuple[int, int]): Wymiary obrazu (w, h).
            h_agl (float | None): Wysokość nad gruntem [m].

        Returns:
            callable: Funkcja pixel_to_gps(u, v) -> tuple[float, float] | (None, None).
        """
        w, h = size
        lat0, lon0 = meta.get('lat'), meta.get('lon')
        if lat0 is None or lon0 is None or not h_agl or h_agl <= 0:
            return lambda u, v: (None, None)

        pxw = meta['sens'][0] / w
        f = meta['f']
        p = math.radians(-meta['pitch'])
        yw = math.radians(meta['yaw'])

        def pixel_to_gps(u, v):
            cx = (u - (w - 1) / 2.0) * pxw
            cy = (v - (h - 1) / 2.0) * pxw
            fwd = (math.cos(p), 0.0, -math.sin(p))
            up = (math.sin(p), 0.0, math.cos(p))
            rh = f * fwd[0] - cy * up[0]
            rr = cx
            ru = f * fwd[2] - cy * up[2]
            if ru >= -1e-9:
                return (None, None)
            t = -h_agl / ru
            fh = rh * t
            r = rr * t
            north_m = fh * math.cos(yw) - r * math.sin(yw)
            east_m = fh * math.sin(yw) + r * math.cos(yw)
            lat = lat0 + north_m / 111320.0
            lon = lon0 + east_m / (111320.0 * math.cos(math.radians(lat0)))
            return (lat, lon)

        return pixel_to_gps

    @staticmethod
    def dystans_m(a, b):
        """Oblicza przybliżony dystans płaski [m] między dwoma punktami {'lat', 'lon'}."""
        dy = (a['lat'] - b['lat']) * 111320.0
        dx = (a['lon'] - b['lon']) * 111320.0 * math.cos(math.radians((a['lat'] + b['lat']) * 0.5))
        return math.hypot(dx, dy)

    def grupuj(self, wiersze):
        """Grupuje trafienia z różnych zdjęć oddalone o <= promien_m w klastry (miejsca).

        Args:
            wiersze (list[dict]): Lista trafień ze wszystkich zdjęć.

        Returns:
            list[dict]: Posortowana lista zagregowanych miejsc.
        """
        gr = []
        z_gps = [w for w in wiersze if w.get('lat') is not None and w.get('lon') is not None]
        for w in sorted(z_gps, key=lambda x: -x['dT']):
            kand = [
                g
                for g in gr
                if all(t['plik'] != w['plik'] for t in g['trafienia'])
                and self.dystans_m(w, g['srodek']) <= self.promien_m
            ]
            if kand:
                g = min(kand, key=lambda g: self.dystans_m(w, g['srodek']))
                g['trafienia'].append(w)
                tot = sum(t['dT'] for t in g['trafienia'])
                g['srodek'] = {
                    'lat': sum(t['lat'] * t['dT'] for t in g['trafienia']) / tot,
                    'lon': sum(t['lon'] * t['dT'] for t in g['trafienia']) / tot,
                }
            else:
                gr.append({'srodek': {'lat': w['lat'], 'lon': w['lon']}, 'trafienia': [w]})

        wyn = []
        for g in gr:
            t = g['trafienia']
            pliki = sorted(set(x['plik'] for x in t))
            dt_max = max(x['dT'] for x in t)
            tmax = max(x['tmax'] for x in t)
            rozrzut = max(self.dystans_m(x, g['srodek']) for x in t)
            slaby = dt_max < self.prog_slaby
            wiarygodnosc = dt_max * math.sqrt(len(pliki))
            wyn.append(
                dict(
                    lat=g['srodek']['lat'],
                    lon=g['srodek']['lon'],
                    zdjec=len(pliki),
                    pliki=pliki,
                    tmax=tmax,
                    dT=dt_max,
                    rozrzut=rozrzut,
                    slaby=slaby,
                    wiarygodnosc=wiarygodnosc,
                )
            )

        wyn.sort(key=lambda x: (x['slaby'], -x['wiarygodnosc']))
        for i, x in enumerate(wyn, 1):
            x['nr'] = i
            x['kategoria'] = 'do sprawdzenia' if x['slaby'] else 'mocne'
            x['uwaga'] = ''
            if x['slaby'] and x['zdjec'] >= 3:
                x['uwaga'] = (
                    'slaby, ale staly na %d zdjeciach (rozrzut %.1f m) - drzewo albo osoba, ktora sie nie rusza; sprawdz recznie'
                    % (x['zdjec'], x['rozrzut'])
                )
            elif x['slaby']:
                x['uwaga'] = 'slaby, na %d zdj. - sprawdz recznie' % x['zdjec']
        return wyn

    @staticmethod
    def rysuj(temps, trafienia, out_png):
        """Zapisuje powiększony 2x obraz z zaznaczonymi anomaliami (*_anomalie.png)."""
        lo, hi = np.percentile(temps, (1, 99.5))
        g = np.clip((temps - lo) / max(hi - lo, 1e-6), 0, 1)
        u8 = ((1.0 - g) * 255).astype(np.uint8)
        im = Image.fromarray(u8, 'L').convert('RGB')
        im = im.resize((im.width * 2, im.height * 2), Image.LANCZOS)
        dr = ImageDraw.Draw(im)
        for i, r in enumerate(trafienia, 1):
            u, v = r['u'] * 2.0, r['v'] * 2.0
            dr.ellipse([u - 22, v - 22, u + 22, v + 22], outline=(255, 0, 0), width=3)
            dr.text((u + 25, v - 25), str(i), fill=(255, 0, 0))
        im.save(str(out_png))

    @staticmethod
    def _styl_zbiorczy(x, n_mocnych):
        if x['slaby']:
            return 's'
        i = x['nr']
        if i <= max(1, n_mocnych // 3):
            return 'c'
        if i <= max(2, 2 * n_mocnych // 3):
            return 'p'
        return 'z'

    def _zapisz_kml_anomalie(self, path, wiersze):
        out = [
            '<?xml version="1.0" encoding="UTF-8"?><kml xmlns="http://www.opengis.net/kml/2.2"><Document><name>Termo anomalie</name>',
            self._style_xml(),
        ]
        for w in wiersze:
            if w.get('lat') is None or w.get('lon') is None:
                continue
            if w['dT'] < self.prog_slaby:
                st = 's'
            elif w['dT'] >= 2.0 * self.prog_slaby:
                st = 'c'
            else:
                st = 'p'
            out.append(
                '<Placemark><name>%s #%d</name><styleUrl>#%s</styleUrl>'
                '<description>max %.1f C, dT +%.1f K, %d px</description>'
                '<Point><coordinates>%.6f,%.6f,0</coordinates></Point></Placemark>'
                % (w['plik'], w['nr'], st, w['tmax'], w['dT'], w['area'], w['lon'], w['lat'])
            )
        out.append('</Document></kml>')
        with open(path, 'w', encoding='utf-8') as f:
            f.write(''.join(out))

    def _zapisz_kml_zbiorcze(self, path, punkty):
        n_m = sum(1 for x in punkty if not x['slaby'])
        out = [
            '<?xml version="1.0" encoding="UTF-8"?><kml xmlns="http://www.opengis.net/kml/2.2"><Document><name>Termo - punkty zbiorcze</name>',
            self._style_xml(),
        ]
        for x in punkty:
            st = self._styl_zbiorczy(x, n_m)
            opis = '%s; wiarygodnosc %.1f, max %.1f C, dT +%.1f K; zdjecia: %s' % (
                x['kategoria'].upper(),
                x['wiarygodnosc'],
                x['tmax'],
                x['dT'],
                ', '.join(x['pliki']),
            )
            if x['uwaga']:
                opis += '; UWAGA: ' + x['uwaga']
            out.append(
                '<Placemark><name>#%d (%d zdj.)%s</name><styleUrl>#%s</styleUrl>'
                '<description>%s</description>'
                '<Point><coordinates>%.6f,%.6f,0</coordinates></Point></Placemark>'
                % (x['nr'], x['zdjec'], ' ?' if x['slaby'] else '', st, opis, x['lon'], x['lat'])
            )
        out.append('</Document></kml>')
        with open(path, 'w', encoding='utf-8') as f:
            f.write(''.join(out))

    def zapisz_raporty(self, out_dir, wiersze, grupy):
        """Zapisuje pliki anomalie.csv, anomalie.kml, zbiorcze.csv i zbiorcze.kml.

        Args:
            out_dir (str | Path): Katalog docelowy TermoAnaliza.
            wiersze (list[dict]): Lista wszystkich trafień per zdjęcie.
            grupy (list[dict]): Lista zgrupowanych miejsc.
        """
        out_path = Path(out_dir)
        out_path.mkdir(parents=True, exist_ok=True)

        punkty = grupy[:self.top_n] if (self.top_n and self.top_n > 0) else grupy

        with open(out_path / 'anomalie.csv', 'w', newline='', encoding='utf-8-sig') as f:
            w = csv.writer(f, delimiter=';')
            w.writerow(['plik', 'nr', 'szerokosc', 'dlugosc', 'temp_max_C', 'dT_K', 'pole_px', 'px', 'py'])
            for r in wiersze:
                w.writerow([
                    r['plik'],
                    r['nr'],
                    f"{r['lat']:.6f}" if r.get('lat') is not None else '',
                    f"{r['lon']:.6f}" if r.get('lon') is not None else '',
                    f"{r['tmax']:.1f}",
                    f"{r['dT']:.1f}",
                    r['area'],
                    round(r['u']),
                    round(r['v']),
                ])

        self._zapisz_kml_anomalie(out_path / 'anomalie.kml', wiersze)

        with open(out_path / 'zbiorcze.csv', 'w', newline='', encoding='utf-8-sig') as f:
            w = csv.writer(f, delimiter=';')
            w.writerow([
                'miejsce', 'kategoria', 'szerokosc', 'dlugosc', 'liczba_zdjec',
                'wiarygodnosc', 'temp_max_C', 'dT_K', 'rozrzut_m', 'uwaga', 'zdjecia',
            ])
            for g in punkty:
                w.writerow([
                    g['nr'],
                    g['kategoria'],
                    f"{g['lat']:.6f}",
                    f"{g['lon']:.6f}",
                    g['zdjec'],
                    f"{g['wiarygodnosc']:.1f}",
                    f"{g['tmax']:.1f}",
                    f"{g['dT']:.1f}",
                    f"{g['rozrzut']:.1f}",
                    g['uwaga'],
                    ', '.join(g['pliki']),
                ])

        self._zapisz_kml_zbiorcze(out_path / 'zbiorcze.kml', punkty)

    def export_for_files(self, file_paths, output_dir, msg_callback=None):
        """Przetwarza listę plików i generuje raporty TermoAnaliza w katalogu docelowym.

        Przetwarza wyłącznie obrazy termowizyjne z kamer Autel. Zdjęcia innych
        producentów są pomijane z komunikatem.

        Args:
            file_paths (list[str | Path]): Lista ścieżek do przeanalizowanych zdjęć.
            output_dir (str | Path): Katalog wyjściowy (np. <output>/ADIAT_Results/TermoAnaliza).
            msg_callback (callable | None): Opcjonalny callback do komunikatów postępu (np. sig_msg.emit).

        Returns:
            dict: Podsumowanie eksportu ('processed', 'skipped', 'hits', 'clusters', 'output_dir').
        """
        out_path = Path(output_dir)
        supported_files = []
        skipped_unsupported = 0

        for fp in sorted(file_paths, key=lambda x: Path(x).name.upper()):
            p = Path(fp)
            if not p.is_file():
                continue
            if self.is_autel_image(p) or self.is_dji_image(p):
                supported_files.append(p)
            else:
                skipped_unsupported += 1

        if skipped_unsupported > 0:
            msg = f"TermoAnaliza: pominięto {skipped_unsupported} zdjęć bez obsługiwanych danych termowizyjnych (Autel/DJI)."
            self.logger.info(msg)
            if msg_callback:
                msg_callback(msg)

        if not supported_files:
            msg = "TermoAnaliza: brak zdjęć termowizyjnych Autel/DJI do eksportu CSV/KML."
            self.logger.info(msg)
            if msg_callback:
                msg_callback(msg)
            return {
                'processed': 0,
                'skipped': skipped_unsupported,
                'hits': 0,
                'clusters': 0,
                'output_dir': str(out_path),
            }

        out_path.mkdir(parents=True, exist_ok=True)
        wiersze = []
        processed = 0

        for p in supported_files:
            res = self.czytaj(p)
            if res is None:
                self.logger.warning(f"TermoAnaliza: brak danych termicznych w pliku {p.name}")
                continue
            temps, meta = res
            processed += 1
            traf = self.analizuj(temps)
            h_agl = self.h_reczna or (
                meta['lrf'] * math.sin(math.radians(-meta['pitch']))
                if meta.get('lrf') and meta.get('pitch')
                else meta.get('agl')
            )
            p2g = self.rzut(meta, (temps.shape[1], temps.shape[0]), h_agl)
            if self.generate_png:
                self.rysuj(temps, traf, out_path / f"{p.stem}_anomalie.png")
            for i, r in enumerate(traf, 1):
                lat, lon = p2g(r['u'], r['v'])
                wiersze.append(dict(plik=p.name, nr=i, lat=lat, lon=lon, **r))

        grupy = self.grupuj(wiersze)
        self.zapisz_raporty(out_path, wiersze, grupy)

        punkty = grupy[:self.top_n] if (self.top_n and self.top_n > 0) else grupy
        mocne = sum(1 for g in punkty if not g['slaby'])
        slabe = sum(1 for g in punkty if g['slaby'])
        summary_msg = (
            f"TermoAnaliza: zapisano raporty w {out_path} "
            f"(zdjęć: {processed}, trafień: {len(wiersze)}, "
            f"miejsc mocnych: {mocne}, do sprawdzenia: {slabe})."
        )
        self.logger.info(summary_msg)
        if msg_callback:
            msg_callback(summary_msg)

        return {
            'processed': processed,
            'skipped': skipped_unsupported,
            'hits': len(wiersze),
            'clusters': len(punkty),
            'output_dir': str(out_path),
        }
