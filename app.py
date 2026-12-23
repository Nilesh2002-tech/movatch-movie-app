
import streamlit as st
from pathlib import Path
import re

st.set_page_config(
    page_title="Movatch",
    page_icon="🎬",
    layout="wide"
)

root = Path(__file__).parent

html = (root / "index.html").read_text(encoding="utf-8")

# Load local CSS files
html = re.sub(
    r'<link rel="stylesheet" href="(src/[^"]+)">',
    lambda m: "<style>" +
    (root / m.group(1)).read_text(encoding="utf-8") +
    "</style>",
    html
)

# Load local JavaScript files
html = re.sub(
    r'<script src="(src/[^"]+)"></script>',
    lambda m: "<script>" +
    (root / m.group(1)).read_text(encoding="utf-8") +
    "</script>",
    html
)

# Display Movatch
st.iframe(html, height=900)
