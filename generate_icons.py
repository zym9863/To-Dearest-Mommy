"""使用 Pillow 将 `icon.png` 生成多尺寸图标文件。"""
from __future__ import annotations

from pathlib import Path

from PIL import Image

# 目标图标尺寸列表
ICON_SIZES = [64, 96, 128, 192, 256, 384, 512]


def load_source_image(source_path: Path) -> Image.Image:
    """加载源图标图片并返回 Pillow 图像对象。"""
    return Image.open(source_path).convert("RGBA")


def ensure_output_dir(output_dir: Path) -> None:
    """确保输出目录存在，如不存在则创建。"""
    output_dir.mkdir(parents=True, exist_ok=True)


def save_resized_icons(image: Image.Image, output_dir: Path, sizes: list[int]) -> None:
    """遍历尺寸列表，将源图像缩放并输出为 PNG 文件。"""
    for size in sizes:
        resized = image.resize((size, size), Image.LANCZOS)
        output_path = output_dir / f"icon-{size}.png"
        resized.save(output_path, format="PNG")
        print(f"generated {output_path}")


def main() -> None:
    """根据项目结构生成 PWA 所需的多尺寸图标。"""
    project_root = Path(__file__).resolve().parent
    source_path = project_root / "icon.png"
    output_dir = project_root / "public" / "icons"

    if not source_path.exists():
        raise FileNotFoundError("未找到源文件 icon.png，请确认文件存在于项目根目录。")

    ensure_output_dir(output_dir)
    image = load_source_image(source_path)
    save_resized_icons(image, output_dir, ICON_SIZES)


if __name__ == "__main__":
    main()
