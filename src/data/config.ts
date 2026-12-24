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
    src: '/audio/I%20Love%20You.mp3',
    volume: 0.4,
  },

  /** Video nền: đặt file vào public/video/ rồi điền đường dẫn tại đây. */
  backgroundVideo: {
    src: '/video/Video.mp4',
  },

  welcome: {
    title: 'Merry Christmas, My Love',
    subtitle: 'Một cuốn nhật ký nhỏ dành riêng cho em',
    button: 'Bắt đầu hành trình',
  },

  counter: {
    heading: 'Chúng ta đã bên nhau được',
    footnote: 'và từng giây trôi qua đều đáng nhớ',
  },

  diary: {
    coverTitle: 'OUR LITTLE LOVE STORY',

    firstChapter: {
      heading: 'Lần đầu gặp nhau',
      photo: '/photos/1798078333565_61621072242103591_7944945421585556415_2c956d43bc186dc0b5c256a797e3ae20.jpg',
      date: '24 · 10 · 2022',
      story:
        'Ngày đầu tiên anh nói ra lời yêu em, anh đã biết rằng mình muốn cùng em đi hết quãng đường phía trước. Cảm ơn em vì đã đến bên anh, vì đã ở lại, và luôn luôn song hành cùng anh',
    },

    memories: {
      heading: 'Our Memories',
      items: [
        { photo: '/photos/1798078333599_61621072242103591_7944945421585556415_902bbec4dc42f12b74ade715d13ab3a9.jpg', caption: 'Ngày tốt nghiệp lần 2', date: '10 · 2026' },
        { photo: '/photos/1798078333617_61621072242103591_7944945421585556415_5e6d4666cabc856715eb791f1fb00eac.jpg', caption: 'Luôn bên nhau', date: 'My love' },
        { photo: '/photos/1798078333631_61621072242103591_7944945421585556415_893788de8acf0fa2c06804bc0325b5e8.jpg', caption: 'Siêu thị cùng nhau', date: 'Best Day' },
        { photo: '/photos/1798078333643_61621072242103591_7944945421585556415_c9eb1d633c0b5ff4f9fba7a147fa8421.jpg', caption: 'Hội An cùng nhau', date: 'Thanks Baby' },
      ] as Memory[],
    },

    adventures: {
      heading: 'Our Adventures',
      items: [
        { photo: '/photos/1798078333653_61621072242103591_7944945421585556415_36ba04a1dc2e60c87ba9b8ae9ca03c79.jpg', place: 'Đà Nẵng', date: 'Our Location', note: 'Thành Phố cùng nhau' },
        { photo: '/photos/1798078333661_61621072242103591_7944945421585556415_01bb22bba339227b8c472e9ecfda5016.jpg', place: 'Huế', date: 'Explore together', note: 'Lạnh, lạ lẫm' },
      ] as Adventure[],
      ticket: { from: 'HOME', to: 'FOREVER', label: 'ADMIT TWO', code: 'No. 2410' },
    },

    littleThings: {
      heading: 'Little Things I Love',
      notes: [
        'Muốn nụ cười của em luôn nở trên môi',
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
        { photo: '/photos/1798078333668_61621072242103591_7944945421585556415_92d02b76c5fa00ddc0221c66b05b28b1.jpg', title: 'Đón tết có nhau', date: '2025', story: 'Luôn có em cùng bước sang năm mới' },
        { photo: '/photos/1798078333675_61621072242103591_7944945421585556415_ee46969edc887cb79d45a678598e5355.jpg', title: 'Cùng nhau kết thúc chương đầu', date: '2023', story: 'Đơn giản cùng nhau bước sang chương mới' },
        { photo: '/photos/1798078333683_61621072242103591_7944945421585556415_b7a3cb78439c6e10469861b51953bcd1.jpg', title: 'Sinh nhật có nhau', date: '26 · 08 · 2025', story: 'Một năm — và anh vẫn muốn thêm nhiều năm nữa.' },
      ] as Moment[],
    },

    christmas: {
      heading: 'Christmas Chapter',
      photo: '/photos/Ảnh giáng sinh.jpg',
      memory:
        'Giáng Sinh năm ấy, chúng mình đứng dưới những dây đèn nhấp nháy và ước chung một điều ước.',
      wish: 'Chúc em một mùa Giáng Sinh ấm áp, bình yên và thật nhiều yêu thương.',
    },

    finalPage: {
      heading: 'Gửi em của tương lai',
      letter:
        'Dù mai này mọi thứ có đổi thay, anh mong em vẫn nhớ rằng có một người luôn bên em — mỗi ngày, mỗi mùa đông, mỗi Giáng Sinh.',
      futureNote: 'Hẹn em ở Giáng Sinh năm sau, và rất nhiều năm sau nữa.',
      signature: 'Anh',
    },
  },

  gift: {
    heading: 'Một món quà nhỏ',
    hint: 'Chạm vào hộp quà để mở',
    message: 'Món quà lớn nhất của anh là được ở bên em. Mong rằng chặng đường phía trước sẽ luôn có em cùng anh bước đi cho dù gập gềnh khó khăn.',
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
      'CHúng ta hãy cùng nhau đi theo 4 bước nhé: 1. Bước vào thế giới của chúng ta, 2. Bước vào những kỷ niệm, 3. Bước vào những chuyến phiêu lưu, 4. Bước vào tương lai.',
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
