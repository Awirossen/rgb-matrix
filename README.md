# RGB Matrix

A Persian, right-to-left lighting editor for modular LED displays. Open [public/index.html](public/index.html) locally in a modern browser. No build, external assets or runtime dependencies are required.

## طراحی و پیش‌نمایش

- با کلیدهای + و − کنار تعداد طبقات و ستون‌ها از پایین یا راست بوم را تغییر دهید. هر شلف دو ردیف ۳۰تایی دارد. حداکثر اندازه ۶ طبقه و ۴ ستون با ۱۴۴۰ چراغ است.
- برای نقاشی، قلم یا نقشهٔ انتخاب شلف‌ها را باز کنید. ستون‌های تازه در سمت راست اضافه می‌شوند. رنگ‌های قبلی در جای خود می‌مانند و مسیرها با کل بوم تطبیق پیدا می‌کنند.
- برای حرکت از رسم آزاد، نقطه‌چینی، فریم‌ها و صف نمایش استفاده کنید. در بخش تعامل می‌توانید حرکت دست را با ماوس یا لمس شبیه‌سازی کنید.
- پیش‌نویس در همان مرورگر می‌ماند. برای انتقال طرح از ذخیره و باز کردن JSON استفاده کنید. پروژه‌ها به سرور ارسال نمی‌شوند.

## Development

Edit the self-contained HTML in `public/`. The geometry, render and wiring functions define the visual coordinates, animation sampling and export mapping. Deploy only the public directory as static assets.

Run `node --test tests/layout.test.cjs` with Node.js 20+ for layout and export checks.

## Project format

ShelfStudio/2 stores the layout, frames, normalized paths, event settings and captured scenes. Original ShelfStudio/1 files import as 4 rows by 2 columns. Each frame uses row-major RGB hex values with a stride of 30 × columns. Shelf IDs follow visual row order. Each column has a separate logical chain. The top strip runs left to right and the bottom returns right to left. The first two outputs retain D13 and D14. Extra outputs have null pins pending physical design. This editor previews light and simulated gestures only.
