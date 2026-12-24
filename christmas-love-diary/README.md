# Christmas Love Diary

Website kỷ niệm ngày yêu nhau + quà Giáng Sinh. React + Vite + TypeScript + Tailwind v4 + Framer Motion + StPageFlip.

## Chạy

```bash
npm install
npm run dev      # phát triển
npm run build    # build production vào dist/
npm run preview  # xem thử bản build
```

## Thay nội dung — chỉ cần sửa `src/data/config.ts`

| Muốn đổi            | Sửa ở                                              |
| ------------------- | -------------------------------------------------- |
| Tên hai người       | `couple.me`, `couple.partner`                      |
| Ngày bắt đầu yêu    | `couple.startDate` (ISO, ví dụ `2023-02-14T19:00:00`) |
| Ảnh                 | các trường `photo` (để `""` thì hiện khung chờ)    |
| Caption / ngày tháng| `diary.memories.items`, `adventures.items`, `specialMoments.items` |
| Lời kể, thư tình    | `diary.firstChapter`, `diary.finalPage`, `letter`  |
| Hộp quà             | `gift`                                             |
| Lời chúc cuối       | `finale`                                           |

**Ảnh thật:** bỏ file vào `public/photos/` (ví dụ `public/photos/lan-dau.jpg`) rồi điền `"/photos/lan-dau.jpg"`.
Nên dùng ảnh đã nén (≤ 300 KB mỗi ảnh) để lật trang mượt trên điện thoại.

**Video mở đầu:** đặt video kỷ niệm (mp4, nên ≤ 15 MB, 10–30 giây, đã nén H.264) vào `public/video/memory.mp4` hoặc đổi `hero.video`. Video tự phát, tắt tiếng, lặp vô hạn. Chưa có video thì hiện cảnh cây thông mặc định. Ba dòng chữ mở đầu sửa ở `hero.title` và `hero.lines`.

**Tải theo lượt cuộn:** mỗi phần (nhật ký, bộ đếm, hộp quà, thư, màn cuối) là một chunk riêng, chỉ tải và chạy hiệu ứng khi người xem cuộn gần tới.

**Nhạc nền:** đặt `christmas.mp3` vào `public/audio/` (hoặc đổi `music.src`). Nhạc chỉ phát sau khi người xem bấm "Bắt đầu hành trình" hoặc nút nhạc ở góc phải; luôn có nút tắt. Dùng nhạc bạn có bản quyền/được phép dùng.
Tiếng lật giấy mặc định bật (tổng hợp bằng Web Audio, có thêm tiếng trang hạ xuống), tắt được dưới cuốn sách; muốn dùng tiếng thật thì điền `music.flipSound`.

## Cấu trúc

```
src/
  data/config.ts      dữ liệu cá nhân (tách khỏi giao diện)
  sections/           Welcome, Counter, Diary, Gift, Letter, Finale
  components/         Polaroid, Stickers, Lightbox, ChristmasTree, ...
    diary/            DiaryBook (tích hợp page-flip) + pages/ (từng trang)
  animations/         Snowfall, HeartFireworks, Reveal, CursorSparkle, ChristmasLights
  hooks/              useLoveCounter, useTypewriter, useAudio, useReducedMotion
  styles/global.css   theme màu, texture giấy, keyframes
```

## Ghi chú kỹ thuật
- Cuốn nhật ký có 14 trang (bìa trước, 12 trang trong, bìa sau). Trang trong được render bằng React portal vào các thẻ do page-flip quản lý.
- Mobile hiển thị một trang mỗi lần, vuốt để lật. Desktop: kéo góc trang hoặc dùng nút / phím ← →.
- `prefers-reduced-motion` được tôn trọng: tuyết giảm, hiệu ứng gõ/viết hiện ngay, rung/nảy tắt.
- Ảnh dùng `loading="lazy"`; cuốn sách chỉ được dựng khi người xem cuộn gần tới.
