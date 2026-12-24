/**
 * ============================================================
 *  FILE CẤU HÌNH DUY NHẤT — CHỈ CẦN SỬA FILE NÀY
 * ============================================================
 *  - Tên hai người, ngày bắt đầu yêu
 *  - Ảnh, caption, ngày tháng từng trang nhật ký
 *  - Nội dung hộp quà, bức thư tình, lời chúc cuối
 *
 *  Cách thay ảnh thật: bỏ ảnh vào `public/photos/` rồi điền đường dẫn
 *  dạng "/photos/ten-anh.jpg" vào trường `photo`.
 *  Để trống ("") thì website hiển thị khung ảnh chờ "Đặt ảnh của hai bạn".
 */

export interface Memory {
  photo: string
  caption: string
  date: string
}

export interface Adventure {
  photo: string
  place: string
  date: string
  note: string
}

export interface Moment {
  photo: string
  title: string
  date: string
  story: string
}

export const config = {
  couple: {
    me: 'Anh',
    partner: 'Em',
    /** Ngày bắt đầu yêu — định dạng ISO, giờ địa phương. */
    startDate: '2022-10-24T19:00:00',
  },

  /** Nhạc nền: đặt file mp3 vào public/audio/ rồi điền đường dẫn. Để "" nếu chưa có. */
  music: {
    src: '/public/audio/I Love You.mp3',
    volume: 0.4,
    /** Tiếng lật giấy: để trống thì dùng âm thanh tổng hợp sẵn. */
    flipSound: '',
  },

  hero: {
    /** Video kỷ niệm chạy vòng lặp (đặt file vào public/video/). Chưa có file thì hiện cảnh rừng thông mặc định. */
    video: '/public/video/Video.mp4',
    poster: '',
    eyebrow: '24 · 10',
    title: 'Merry Christmas, My Love',
    /** Hai câu mở đầu hiện lần lượt bên dưới tiêu đề */
    lines: [
      'Giữa mùa đông lạnh, em là ngọn đèn nhỏ sưởi ấm cả trái tim anh.',
      'Cuốn nhật ký này, anh viết riêng cho chúng mình.',
    ],
    scrollLabel: 'Mở cuốn nhật ký',
  },

  counter: {
    heading: 'Chúng ta đã yêu nhau được',
    footnote: 'và từng giây trôi qua đều đáng nhớ',
  },

  diary: {
    coverTitle: 'OUR LITTLE LOVE STORY',

    firstChapter: {
      heading: 'Lần đầu gặp nhau',
      photo: '',
      date: '14 · 02 · 2023',
      story:
        'Hôm đó trời se lạnh. Anh chưa biết rằng một cuộc gặp tình cờ lại trở thành khởi đầu của mọi điều đẹp đẽ. Hãy thay đoạn này bằng câu chuyện thật của hai bạn.',
    },

    memories: {
      heading: 'Our Memories',
      items: [
        { photo: '', caption: 'Buổi hẹn đầu tiên', date: '02 · 2023' },
        { photo: '', caption: 'Quán cà phê quen thuộc', date: '05 · 2023' },
        { photo: '', caption: 'Một chiều mưa nhỏ', date: '08 · 2023' },
        { photo: '', caption: 'Ngày hai đứa nấu ăn cùng nhau', date: '11 · 2023' },
      ] as Memory[],
    },

    adventures: {
      heading: 'Our Adventures',
      items: [
        { photo: '', place: 'Đà Lạt', date: '03 · 2024', note: 'Sương sớm và hai ly cacao nóng' },
        { photo: '', place: 'Hội An', date: '07 · 2024', note: 'Phố đèn lồng, tay trong tay' },
      ] as Adventure[],
      ticket: { from: 'HOME', to: 'FOREVER', label: 'ADMIT TWO', code: 'No. 0214' },
    },

    littleThings: {
      heading: 'Little Things I Love',
      notes: [
        'Cách em cười khi nghĩ anh không để ý',
        'Tiếng em gọi anh mỗi sáng',
        'Đôi bàn tay lạnh luôn tìm tay anh',
        'Những tin nhắn "ngủ ngon" lúc nửa đêm',
        'Em luôn thêm một viên đường vào cà phê của anh',
      ],
    },

    specialMoments: {
      heading: 'Our Special Moments',
      hint: 'Chạm vào ảnh để xem toàn màn hình',
      items: [
        { photo: '', title: 'Lời tỏ tình', date: '14 · 02 · 2023', story: 'Khoảnh khắc tim anh đập nhanh nhất.' },
        { photo: '', title: 'Sinh nhật em', date: '20 · 06 · 2023', story: 'Chiếc bánh nhỏ và điều ước giản dị.' },
        { photo: '', title: 'Kỷ niệm một năm', date: '14 · 02 · 2024', story: 'Một năm — và anh vẫn muốn thêm nhiều năm nữa.' },
      ] as Moment[],
    },

    christmas: {
      heading: 'Christmas Chapter',
      photo: '',
      memory:
        'Giáng Sinh năm ấy, chúng mình đứng dưới những dây đèn nhấp nháy và ước chung một điều ước.',
      wish: 'Chúc em một mùa Giáng Sinh ấm áp, bình yên và thật nhiều yêu thương.',
    },

    finalPage: {
      heading: 'Gửi em của tương lai',
      letter:
        'Dù mai này mọi thứ có đổi thay, anh mong em vẫn nhớ rằng có một người luôn chọn em — mỗi ngày, mỗi mùa đông, mỗi Giáng Sinh.',
      futureNote: 'Hẹn em ở Giáng Sinh năm sau, và rất nhiều năm sau nữa.',
      signature: 'Anh',
    },
  },

  gift: {
    heading: 'Một món quà nhỏ',
    hint: 'Chạm vào hộp quà để mở',
    message: 'Món quà lớn nhất của anh là được ở bên em. Hãy thay dòng này bằng lời nhắn hoặc món quà bí mật của bạn.',
    secret: 'Phiếu "Một buổi hẹn hò tùy em chọn"',
  },

  letter: {
    heading: 'Thư gửi em',
    hint: 'Chạm vào dấu sáp để mở thư',
    greeting: 'Em yêu của anh,',
    body: [
      'Anh không giỏi nói những lời hoa mỹ, nên anh viết ra đây.',
      'Cảm ơn em vì đã đến, vì đã ở lại, và vì đã làm cho mỗi mùa đông của anh trở nên ấm áp.',
      'Mỗi ngày bên em đều là một món quà. Giáng Sinh này, anh chỉ ước một điều: được tiếp tục viết câu chuyện này cùng em.',
    ],
    closing: 'Yêu em rất nhiều,',
    signature: 'Anh',
  },

  finale: {
    message: 'Merry Christmas, My Love',
    subMessage: 'Cảm ơn em đã là điều kỳ diệu của anh.',
    replay: 'Xem lại hành trình',
  },
}

export type Config = typeof config
