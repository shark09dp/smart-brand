"""Cores e geometria da marca para o backend (ReportLab). Copiado de smart-brand/tokens/brand.py: não edite aqui."""

COLORS = {
    "navy": "#0F172A",
    "navy800": "#1E293B",
    "navy950": "#0B1120",
    "cyan": "#00A8E8",
    "blue600": "#0284C7",
    "blue700": "#0369A1",
    "amber": "#F59E0B",
    "amber600": "#D97706",
    "amber700": "#B45309",
    "violet": "#7C3AED",
    "violet400": "#A78BFA",
    "pink": "#DB2777",
    "pink400": "#F472B6",
    "steel": "#64748B",
    "line": "#CBD5E1",
    "paper": "#F8FAFC",
    "profit": "#059669",
    "overrun": "#DC2626",
    "warning": "#D97706"
}

PRODUCTS = {
    "summa-erp": {
        "name": "Summa ERP",
        "color": "#00A8E8",
        "text": "#0284C7"
    },
    "smartobra": {
        "name": "SmartObra",
        "color": "#F59E0B",
        "text": "#D97706"
    },
    "smartweb": {
        "name": "SmartWeb",
        "color": "#7C3AED",
        "text": "#7C3AED"
    },
    "smartpost": {
        "name": "SmartPost",
        "color": "#DB2777",
        "text": "#DB2777"
    }
}

# Vigas do símbolo num quadro 100x100 (y para baixo, como no SVG).
BEAM_TOP = [[80,30],[50,12.68],[20,30],[20,46],[60,69.09],[60,59.09],[30,41.77],[30,34.23],[50,22.68],[80,40]]
BEAM_BOTTOM = [[20,70],[50,87.32],[80,70],[80,54],[40,30.91],[40,40.91],[70,58.23],[70,65.77],[50,77.32],[20,60]]


def draw_symbol(canvas, x, y, size, top=None, bottom=None):
    """Desenha o S (sem hexágono) com canto inferior esquerdo em (x, y) e lado `size` em pontos.

    Uso no rodapé de PDF: draw_symbol(c, 20*mm, 10*mm, 4*mm). Não exige svglib.
    """
    from reportlab.lib.colors import HexColor

    top = top or PRODUCTS["summa-erp"]["color"]
    bottom = bottom or COLORS["navy"]
    k = size / 80.0  # a área útil do S é 80x80 (de 10 a 90)
    for pts, color in ((BEAM_TOP, top), (BEAM_BOTTOM, bottom)):
        p = canvas.beginPath()
        for i, (px, py) in enumerate(pts):
            cx, cy = x + (px - 10) * k, y + (90 - py) * k
            p.moveTo(cx, cy) if i == 0 else p.lineTo(cx, cy)
        p.close()
        canvas.setFillColor(HexColor(color))
        canvas.drawPath(p, stroke=0, fill=1)
