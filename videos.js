// ============================================================
//  影片連結（由 site_writeback.py 自動回寫，也可以手動改）
//  youtube ：影片 ID 或網址      short  ：直式重點版（Shorts）ID
//  duration：片長 "6:35"          sections：各小節開始秒數（數量＝小節數），null 用 content.js 預估
//  noVoice ：無旁白版 ID          mp4    ：自架 MP4（沒有 YouTube 時才用）
// ============================================================

window.SERIES_PLAYLIST = "https://www.youtube.com/playlist?list=PLfnHoVVCe1V8"; // 系列播放清單網址（公開或不公開後才填）
window.SERIES_TRAILER = "";  // 系列前導片 ID（延續型系列）

window.VIDEO_LINKS = {
  u01: { youtube: "mslyATLCnBc", mp4: "", duration: "14:59", sections: [12, 118, 195.7, 336.6, 435.8, 568.3, 652.7, 833.5], noVoice: "", short: "" },
  u02: { youtube: "_4XI7zvHmsY", mp4: "", duration: "14:58", sections: [12, 97.9, 185.4, 271.3, 388.1, 546.9, 681.4, 829.1], noVoice: "", short: "" },
  u03: { youtube: "3TAtBCQbUGI", mp4: "", duration: "14:55", sections: [12, 106, 195.1, 373.5, 481.1, 618.1, 734.6, 827.9], noVoice: "", short: "" },
  u04: { youtube: "gOgcEf99fWY", mp4: "", duration: "14:56", sections: [12, 96.9, 183.6, 297.6, 370.7, 529.8, 673.1, 813.5], noVoice: "", short: "" },
  u05: { youtube: "8U0-5RSGFZ4", mp4: "", duration: "14:56", sections: [12, 93.9, 199.7, 307.9, 426.1, 540.8, 662.8, 826.8], noVoice: "", short: "" },
  u06: { youtube: "sQQEXQ1Q4ik", mp4: "", duration: "15:00", sections: [12, 93.6, 196.7, 304.9, 437, 556.5, 693, 819.1], noVoice: "", short: "" },
  u07: { youtube: "uT2IdI6ZAzA", mp4: "", duration: "15:08", sections: [12, 97.1, 209.4, 323.9, 444.9, 554.8, 690.2, 816.5], noVoice: "", short: "" },
  u08: { youtube: "mfNzyKSPLDg", mp4: "", duration: "15:12", sections: [12, 89.8, 189.6, 307.6, 417.4, 582.7, 699.4, 816.6], noVoice: "", short: "" },
  u09: { youtube: "XaYSYiLI-cY", mp4: "", duration: "15:11", sections: [12, 92.3, 209.4, 312.7, 452.3, 567.6, 695.4, 831.9], noVoice: "", short: "" },
  u10: { youtube: "0B1Bnek118A", mp4: "", duration: "14:55", sections: [12, 104.4, 196.2, 326.6, 413.8, 575.6, 676.3, 806.7], noVoice: "", short: "" },
  u11: { youtube: "P95vA7pX2kU", mp4: "", duration: "14:29", sections: [12, 79, 143.6, 328.5, 442.5, 572.4, 689.5, 806.1], noVoice: "", short: "" },
  u12: { youtube: "6nsfFt7NpHQ", mp4: "", duration: "14:59", sections: [12, 84.1, 176.4, 290.8, 412.7, 521, 674.2, 806.4], noVoice: "", short: "" }
};
