"""Render paired wait-time estimates from the Arena export as an accessible SVG."""

from pathlib import Path
from xml.etree import ElementTree as ET

from compare import DATA, estimate, load

OUT = Path(__file__).with_name("waits.svg")
OPTIONS = (
    ("Alternative 1", "Extra bus at 17:05"),
    ("Alternative 4", "Higher capacity"),
    ("Alternative 3", "Shared routes"),
    ("Alternative 2", "Fixed intervals"),
)
STOPS = (("OSB", "wait_OSB", "#38e5ef"), ("ABÜ", "wait_ABU", "#ffb365"))


def position(minutes):
    """Linear axis from -8 to +2 minutes."""
    if not -8 <= minutes <= 2:
        raise ValueError("Expand the time axis to fit the confidence intervals.")
    return round(662 + 47 * minutes, 2)


def signed(number, decimals=2):
    value = format(abs(number), f".{decimals}f")
    return ("−" if number < 0 else "+" if number > 0 else "") + value


def draw(groups):
    svg = ET.Element("svg", {
        "xmlns": "http://www.w3.org/2000/svg", "viewBox": "0 0 1000 325",
        "width": "1000", "height": "325", "role": "img",
        "aria-labelledby": "title desc", "font-family": "Arial, Helvetica, sans-serif",
    })
    ET.SubElement(svg, "title", id="title").text = "AB07 · Change in simulated mean wait at two stops"
    desc = ET.SubElement(svg, "desc", id="desc")
    description = ["Minutes relative to the base service. Each interval uses 30 paired runs."]

    def add(tag, **attrs):
        return ET.SubElement(svg, tag, {k.replace("_", "-"): str(v) for k, v in attrs.items()})

    def label(x, y, text, size=22, color="#ecf5ff", weight=400, anchor="start"):
        add("text", x=x, y=y, fill=color, font_size=size, font_weight=weight,
            text_anchor=anchor).text = text

    def marker(x, y, stop, color):
        if stop == "OSB":
            add("circle", cx=x, cy=y, r=6, fill=color)
        else:
            add("path", d=f"M{x} {y-7}l7 7 -7 7 -7 -7z", fill=color)

    add("rect", width=1000, height=325, rx=20, fill="#071427")
    label(28, 43, "Mean wait change (min)", 26, weight=700)
    label(394, 42, "95% confidence intervals", 20, "#aac4dc")
    for i, (stop, _, color) in enumerate(STOPS):
        marker(800 + i * 105, 35, stop, color)
        label(815 + i * 105, 43, stop, 22, color, 700)
    for y in range(63, 281, 54):
        add("path", d=f"M28 {y}H972", stroke="#23354c")
    for tick in range(-8, 3, 2):
        x = position(tick)
        add("path", d=f"M{x} 63V279", stroke="#94afc8" if tick == 0 else "#23354c",
            stroke_width=2 if tick == 0 else 1)
        label(x, 306, signed(tick, 0), 19, "#bad0e5", anchor="middle")
    for row, (scenario, name) in enumerate(OPTIONS):
        mid = 90 + row * 54
        label(28, mid + 8, name, 22)
        description.append(name + ".")
        for i, (stop, metric, color) in enumerate(STOPS):
            _, delta, margin = estimate(groups[scenario], groups["Base"], metric)
            lo, hi = position(delta - margin), position(delta + margin)
            y = mid - 9 + i * 18
            add("path", d=f"M{lo} {y}H{hi} M{lo} {y-5}v10 M{hi} {y-5}v10",
                stroke=color, stroke_width=3, stroke_linecap="round")
            marker(position(delta), y, stop, color)
            label(862 + i * 105, mid + 8, signed(delta), 23, color, 700, "end")
            description.append(f"{stop} {delta:+.2f} with interval {delta-margin:+.2f} to {delta+margin:+.2f}.")
    desc.text = " ".join(description)
    ET.indent(svg)
    return ET.tostring(svg, encoding="utf-8") + b"\n"


if __name__ == "__main__":
    OUT.write_bytes(draw(load(DATA)))
