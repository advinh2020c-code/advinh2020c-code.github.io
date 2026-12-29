/* =========================================================
   TIỆN ÍCH
========================================================= */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const money=n=>new Intl.NumberFormat('vi-VN').format(n)+'₫';
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const EASE='cubic-bezier(.76,0,.24,1)';
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* =========================================================
   ẢNH THẬT: bìa sách văn học Việt Nam, banner & góc đọc sách
   (ưu tiên ảnh gốc, tự động chuyển sang ảnh dự phòng nếu bị chặn)
========================================================= */
const REAL_IMAGES = {
  banner: [
    'https://bizweb.dktcdn.net/100/576/749/products/6241412630003-de6248c7042d465895c63ee497a9d49d-76045f38-5d0d-40ab-b79a-c312a05e544e.jpg?v=1782789771723',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbhl9m0pRf40lRgB_qn5qQ0or1rB0ni3FwQc_4BlpOFe5n_nk8UA5iERuw&s=10'
  ],
  gioithieu: [
    'https://product.hstatic.net/1000237375/product/bia_900x900_dbb77079df0641a5a3c1e4a8064fa6ab.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGc0YqqyDn_nkEPMTOVOPELP9Xvzni87ShbcSiHf6Qf2fz811u0kcC_-M&s=10'
  ],
  trong: [
    'https://images.pexels.com/photos/39615122/pexels-photo-39615122.jpeg?cs=srgb&dl=pexels-jasole-2163868075-39615122.jpg&fm=jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQdoC4HGePi2xxWQnwRakIT6IYiPYCfXiHeLAcmJ8vayHzAYCKKjwuf24p&s=10'
  ],
  sach1: [
    'https://bizweb.dktcdn.net/100/576/749/products/6241412630003-de6248c7042d465895c63ee497a9d49d-76045f38-5d0d-40ab-b79a-c312a05e544e.jpg?v=1782789771723',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbhl9m0pRf40lRgB_qn5qQ0or1rB0ni3FwQc_4BlpOFe5n_nk8UA5iERuw&s=10'
  ],
  sach2: [
    'https://www.nxbtre.com.vn/Images/Book/nxbtre_thumb_30522023_105200.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5uuFvfcun-oPmEO8jt6BLu1hLOqvGzeWaldsfVm88p8NDn7B9MYNv6yA&s=10'
  ],
  sach3: [
    'https://upload.wikimedia.org/wikipedia/vi/3/3d/T%C3%B4i_th%E1%BA%A5y_hoa_v%C3%A0ng_tr%C3%AAn_c%E1%BB%8F_xanh.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrxqCBLM3QAiW2DD5vXd9d1tdc2VeS-VdDEMEteEyRbBpB-xmuwwQ3fK4&s=10'
  ],
  sach4: [
    'https://www.nxbtre.com.vn/Images/Book/nxbtre_full_01372019_043734.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbnWO-CGBDxpm0nL0uUFcBEpggZgGKFfghP4eBXMdMgxPJmHdlBJBuxX0&s=10'
  ],
  sach5: [
    'https://cdn1.fahasa.com/media/catalog/product/s/o/so-do_vu-trong-phung_1.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2_bgEhtRNOMPi0NMwykCGfXIOlVj5CFSK0LxgeX-54AgODsA0MuoJJvs&s=10'
  ],
  sach6: [
    'https://upload.wikimedia.org/wikipedia/vi/b/b1/T%E1%BA%AFt_%C4%91%C3%A8n-Nh%C3%A3_Nam.jpeg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2aFG_mgq_AfrqD4_zEvaR_S0TpRNYGo_4TwUwiy7ZhJIJZvNfEndc-Vk&s=10'
  ],
  sach7: [
    'https://cdn1.fahasa.com/media/catalog/product/c/h/chi_pheo_2017_1_2018_07_25_09_10_41.JPG',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcfWqUytwGce8yOVOhWyYjhdcB8uBAKMePXwkH0AnK1_ZgQrMTp_paNQQ&s=10'
  ],
  sach8: [
    'https://bizweb.dktcdn.net/thumb/1024x1024/100/576/749/products/9e8f90f2-17cd-43a0-bd05-c73be3c4fada.jpg?v=1780472769100',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNwHZ4jIJeiL4XBHmQZYhkggk6R4YPz51abt5T774c9AS74ovNEeSovLg&s=10'
  ],
  sach9: [
    'https://www.nxbtre.com.vn/Images/Book/nxbtre_full_10152022_031532.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_FnKMKILPvnnA75nCFmvihVKSJV86kDADInaqpB-iEecurtqlqxmVXwse&s=10'
  ],
  sach10: [
    'https://product.hstatic.net/200000692705/product/nhat_ky_dang_thuy_tram_799704468bb840f3aecc50c2530da6ee_e2a7d9608bb044308e4f4d4fa6f337f3_grande.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjxwbNGO5rQUoUM12ImbXh1iwpwIAagw5G1h494SmwqD-a19NCNUMAqRvS&s=10'
  ],
  sach11: [
    'https://product.hstatic.net/1000237375/product/bia_900x900_dbb77079df0641a5a3c1e4a8064fa6ab.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGc0YqqyDn_nkEPMTOVOPELP9Xvzni87ShbcSiHf6Qf2fz811u0kcC_-M&s=10'
  ],
  sach12: [
    'https://cdn1.fahasa.com/media/catalog/product/n/x/nxbtre_full_22592021_045917_1.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGEXrNivNfC6muMd06kl6yOucSgV2AaVwaxAcPcJ_sg-OEiGYEW-QxntU&s=10'
  ],
  sach13: [
    'https://cdn1.fahasa.com/media/catalog/product/8/9/8935236427838.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQX-PTUgiGxtBantGte7eHGRbzINYwsjzjDEam_GhNvNSX9WJVp_l8ujQQ&s=10'
  ],
  sach14: [
    'https://cdn1.fahasa.com/media/catalog/product/i/m/image_138671.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNnwZ_iMvEOLjQGdhR0WFY-Wpo2x9SWs44eaZctUaWflzqftyuPBl2z1M&s=10'
  ],
  sach15: [
    'https://binhbanbook.com/wp-content/uploads/2025/10/z7153097979212_344223ffb4b19044cb7116cc629f6ce4.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7YrNXbVfsNIZvsh5IuNnMG2hRPBJz_OqM3da_kpb6xw5lc2Px6e9qlFj1&s=10'
  ],
  sach16: [
    'https://www.netabooks.vn/Data/Sites/1/Product/22616/viet-nam-danh-tac-vang-bong-mot-thoi.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8Sj6VCSUoOeH9R3Zn9bEIlCYwzLqUwN0fWRiW3L1BfSjFWErDspNr-Nk&s=10'
  ],
  sach17: [
    'https://bizweb.dktcdn.net/thumb/1024x1024/100/576/749/products/que-noi-bia-tb-2019.jpg?v=1769075652823',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZ0hQifzzqY7ASrx9mR1NZYOpeuOv-D-M9YUn5HMQAlkRVPb1MjuncvUhw&s=10'
  ],
  sach18: [
    'https://bizweb.dktcdn.net/thumb/1024x1024/100/576/749/products/tuoi-tho-du-doi-t1-ad11ae5e364d4fd1a3e563754f8df81d-42b5d030cfdd4f06bd7c68650fd113cb-619938aa-e58c-43f7-a6c8-c327c491457f.jpg?v=1782732791020',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRp9gCq00LIahNUIURG-C7Z9bUmx3srl7zc7iOapYG02jSy_9SSj6nkI8ZT&s=10'
  ],
  sach19: [
    'https://www.netabooks.vn/Data/Sites/1/Product/8700/1.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0sJTtxaZ3mhDyiRVh6vbJAmcyCJ0igWXDFB4ND_c4WNrXEoFOmoahNVXp&s=10'
  ],
  sach20: [
    'https://www.netabooks.vn/Data/Sites/1/Product/9320/1.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKfjEEPLamC6Wyaqozv5s80N2Q2Wqc1_5pIAacKsiHDQq_EvY6Y2fW9Zo&s=10'
  ],
  sach21: [
    'https://www.nxbtre.com.vn/Images/Book/nxbtre_full_20092017_050942.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnfkXU-De-txkJaiTd3sz11AQ488pTzx7HOlzudJ07LEjnzRk3u51k78s8&s=10'
  ],
  sach22: [
    'https://bizweb.dktcdn.net/thumb/grande/100/576/749/products/tu-sach-thanh-nien-mai-mai-tuoi-hai-muoi-chao-mung-dhdtq-tb-2026.jpg?v=1772186730470',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQt35sL1FNZhcGYXq5DmxIua2HyFityptRX4KpSi4p0ffUUddhaTGaSeLg&s=10'
  ],
  sach23: [
    'https://bizweb.dktcdn.net/thumb/1024x1024/100/576/749/products/tu-sach-van-hoc-trong-nha-truong-mua-la-rung-trong-vuon-bia-7efe3823e5f14f4aac0e58c7aba4579d.jpg?v=1760788147573',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRC1i_NSIN0176OadVWI-YTRjCTYde38_5a6hS1mTV0t5IQMuSuDEXIYcU&s=10'
  ],
  sach24: [
    'https://bizweb.dktcdn.net/thumb/1024x1024/100/370/339/products/thoi-xa-vang.jpg?v=1626315726677',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxRzluKzO-5x0OqsdKXeS17NZC6LfPGx5sB7vzBqvfCqlQp1f04DBM6y1P&s=10'
  ],
  sach25: [
    'https://cdn.hstatic.net/products/1000237375/_nh_web_-_2025-07-14t171145.349_c1afbb34f3ae4596b4fb19f299c8807b_master.png',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5QnNNM831Wr4_8XjCds4mEPHlY5804M_etluN9wstflGEbukT9i4MN1D_&s=10'
  ],
  sach26: [
    'https://www.netabooks.vn/Data/Sites/1/Product/49276/viet-nam-danh-tac-giong-to.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTXB0pzXfxHZAzcCsFOZENJKlyQ-WwW_aRTahpQaKa6PE2Da8OW80Loiw&s=10'
  ],
  sach27: [
    'https://dinhtibooks.com.vn/images/products/2024/01/03/large/bia_buoc-duong-cung-bia_tb-10---2023_1704253091.webp',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEfFfgho13XEnUkWZi-uGlAcSi_jWxPi7DP5yXKgYHACEAI0FNesjxEQ8H&s=10'
  ],
  sach28: [
    'https://product.hstatic.net/1000237375/product/thiet_ke_chua_co_ten__84__7f398d97e2fc41dcad705b99f80be351.png',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThZGHz0BpgueEClPoZVlyAW8mu7I2L_Ns0lNO5BJaB7jV1z3MHvXWWJIGR&s=10'
  ],
  sach29: [
    'https://cdn1.fahasa.com/media/flashmagazine/images/page_images/ha_noi_bam_sau_pho_phuong_tai_ban_2023/2023_09_19_16_23_28_1-390x510.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTiXl-7PyjHlWD_A8OzBkbCAPW41P-r82HwFAcElZWHK0y7-_ZapyDxi3I&s=10'
  ],
  sach30: [
    'https://cdn1.fahasa.com/media/catalog/product/8/9/8936067606195.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRifcUzSc5RF0nzGNTWUYLvMaDabiFo9PZBqYHcGhHF2dRdY4HTrojVnVs&s=10'
  ],
  sach31: [
    'https://cdn1.fahasa.com/media/flashmagazine/images/page_images/song_mon/2024_06_10_16_12_48_1-390x510.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTb7_hoQaev3IrG_BL9gJJrxxxyxl85Oaa_CRrXpiqYgflD2a4Gg0wk4ds&s=10'
  ],
  sach32: [
    'https://cdn1.fahasa.com/media/flashmagazine/images/page_images/danh_tac_van_hoc_viet_nam___hon_buom_mo_tien/2023_01_07_10_25_25_1-390x510.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQuzBS5Z-K3FDouCe5TIjl8Lk9aSRozP4RqAeFWx9SrmI0sB-aThkrWPb2x&s=10'
  ],
  sach33: [
    'https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1630545090i/15744705.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFNDQG2VFSWhbLT6D3yBE4_k1ISKOvxBsVeZFLk28L3f88dwTB8lAhyF8&s=10'
  ],
  sach34: [
    'https://www.netabooks.vn/Data/Sites/1/Product/18282/1.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2EpQITrfbIYMNgmLWaRCgtNxhqugj0wDkehVB4cbsSXXE3sNqX_zHQV4&s=10'
  ],
  sach35: [
    'https://ntthnue.edu.vn/uploads/Images/2015/08/037.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTzzpWwBD5QzvodtP7ytaAEJKhsLsoUGdcn-dqV4w-VgnjFI7ysNwPG9s&s=10'
  ],
  sach36: [
    'https://upload.wikimedia.org/wikipedia/vi/9/98/T%C3%B4i_l%C3%A0_B%C3%AAt%C3%B4.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJtVoeh0Dm5mmyZdG6MZKofkQl281Ux_x2DFQaJBA1xuTOsCCMlMjMOR0&s=10'
  ],
  sach37: [
    'https://www.nxbtre.com.vn/Images/Book/nxbtre_full_13142023_091406.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSwEFSQ05AHOAw90t0zGWR7nBddJKBBPFa_2yHsAI-S1dtCL6VdlCaeYc&s=10'
  ],
  sach38: [
    'https://bizweb.dktcdn.net/thumb/1024x1024/100/576/749/products/la-co-theu-sau-chu-vang-tb-2024.jpg?v=1772187588413',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStS30eD5MsNHMiVvBQSvq1FHwXBmtokZfk9dxkhfawCEGSjtj1ggEW7vGD&s=10'
  ],
  sach39: [
    'https://cdn1.fahasa.com/media/catalog/product/b/u/bup_sen_xanh_bia_phien_ban_ky_niem_2020.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5lANC-CnVh1BgBeZoALceNsaVXib6sdbG2D93X5-Nj9tqY1xQZAkmZgVm&s=10'
  ],
  sach40: [
    'https://bizweb.dktcdn.net/thumb/1024x1024/100/576/749/products/con-ce8ad9d5f5b74ed590161a6738543039-5f93f0481618426f95d2942aadb400de-d5724089fe16412ead9e98fdf39fcfd8-b879e84a-9361-4a51-b392-7405f03c3629.jpg?v=1778143190767',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFq-KW4nwtMJCuWj4oRoqwb4LM8GFth2vDdIRhdF40MdslSWe30QqhBJ4-&s=10'
  ],
  sach41: [
    'https://bizweb.dktcdn.net/thumb/1024x1024/100/576/749/products/chuyen-hoa-chuyen-qua-bia-tb-2026.jpg?v=1784026909233',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYwlEIUaRXgu4miYveKjXJWoUj5wmFj0CPmZb1-Dv7QN3s_fuHOFejCWk&s=10'
  ],
  sach42: [
    'https://upload.wikimedia.org/wikipedia/vi/6/61/Ng%E1%BB%93i_kh%C3%B3c_tr%C3%AAn_c%C3%A2y_cover.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpu3PxdRxaQ74g4WLB1h79-u2O8A-lO9b-vVJgaJjdBZiqqseqTahcITw&s=10'
  ],
  sach43: [
    'https://www.nxbtre.com.vn/Images/Book/copy_21_NXBTreStoryFull_19072013_020726.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTu3fofveYZkCvnCHyuhSLEuwfAO6wQnXQTQr2MyO93IukQ8JsrBfSFwBmf&s=10'
  ],
  sach44: [
    'https://www.nxbtre.com.vn/Images/Book/NXBTreStoryFull_14272015_092722.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqajr4GMQ4ZFv37FhXgtuXN_4JuN-2oiueMaVR_WcL9D3v6g97HolAtjI&s=10'
  ],
  sach45: [
    'https://down-vn.img.susercontent.com/file/sg-11134201-22120-8c1enhu0v3kv4b',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8lopqYvCXAmSPp4eyAhGsS9-v5RwxqOv0YB9eMzU20GOGe3Yr8Bqs83Y&s=10'
  ],
  sach46: [
    'https://www.netabooks.vn/Data/Sites/1/Product/79367/tu-sach-thanh-nien-dau-chan-nguoi-linh-nguyen-minh-chau-1.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgk2JMOXsUmPZ-65jFOUHn5YGTb8XmR43uNcRBqwWYO-DDEGP5BAtEqq9N&s=10'
  ],
  sach47: [
    'https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1404801841i/22677187.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrOGtE0yHTO9z-DaxrdNbvR6UOnXQBsNz5dNvieJSHc57oezDW6goBBhDN&s=10'
  ],
  sach48: [
    'https://book.sachgiai.com/uploads/book/rung-xa-nu/truyen-ngan-rung-xa-nu.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8TnSajtn815tmY2-yLZmhiEIBTi2n51272iSHBHh4Gnk_UXvli_18i7oa&s=10'
  ],
  sach49: [
    'https://bizweb.dktcdn.net/thumb/1024x1024/100/625/048/products/miengngonhanoi1.jpg?v=1769397531357',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWJ8SKUt81D4AQIbviR-3uQ8CCGKBcjQ-Gi7dXl7DtaSA6gqM9nNY0d2Dh&s=10'
  ],
  sach50: [
    'https://www.netabooks.vn/Data/Sites/1/Product/49759/viet-nam-danh-tac-thuong-nho-muoi-hai.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQc-lvFUrN65651s_X9ILWznr5RS02loW2asqSFCP-c0s_YAlA-tfwzONJP&s=10'
  ],
  'sach51': [
    'https://cdn1.fahasa.com/media/catalog/product/c/h/chinh_phu_ngam_013-2.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNDKD8L53XU4kcXcRS6kyE3BYrIVVnGE_upk_ubhFzkmeAimijHomHCSYd&s=10'
  ],
  'sach52': [
    'https://bizweb.dktcdn.net/thumb/1024x1024/100/422/960/products/qt-i4258.jpg?v=1629695028983',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgvF7mK0P8VG1S2rLCKhEBBjsvbHmH36RZ60Y2NeNKXGDUcrprQJturQ&s=10'
  ],
  'sach53': [
    'https://cdn1.fahasa.com/media/catalog/product/9/7/9786044912721.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnt_mPysGu9KntRMnwrkuA2_i3W4zCcaw1dj32TWUvhZBTwlb3bFIA9XQ&s=10'
  ],
  'sach54': [
    'https://bizweb.dktcdn.net/100/576/749/products/truyen-ki-man-luc-bia-tb-2025.jpg?v=1769767373500',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZg8e50BfODstAz8zGPDry0g6qIyOqufWJKW9hQqRwoin9XFDqnFmTvI4j&s=10'
  ],
  'sach55': [
    'https://cdn1.fahasa.com/media/catalog/product/i/m/image_138878.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4EEDn4e6DqrOMuwjefSMfX-y4rCikwm55ayZc8GMRarUXkVs5tStbEwc&s=10'
  ],
  'sach56': [
    'https://bizweb.dktcdn.net/thumb/1024x1024/100/576/749/products/c3d0ac93-49fd-4535-9f26-9f9400cbfced.jpg?v=1780473717177',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTg50laLa_-mArjpVq-2Fhvs9h8whcoJLXpbUVS5rLo2pnDwTTk0h-WoTM&s=10'
  ],
  'sach57': [
    'https://bizweb.dktcdn.net/thumb/1024x1024/100/576/749/products/linh-nam-chich-quai-tb-2025-ca6cc25af40143b2b5613e4805179e58.jpg?v=1760788107970',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDPCz_lQHTDbX1RvXmKatoLKf2ZW-rVFrT4wcx_MNUSNTzEM1ZtbIGSMkj&s=10'
  ],
  'sach58': [
    'https://www.nxbtre.com.vn/Images/Book/nxbtre_full_15302026_093003.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqGS4qxHfw3ox3JC3A_M5I2r8IOgry5o1Cl8f3I-hJRw-aOx0bbBjt9iQ&s=10'
  ],
  'sach59': [
    'https://cdn1.fahasa.com/media/catalog/product/8/9/8936071674074_1_1.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQA2nyQfxqdz1xUNgOVZvznv4Jy32HwEjeyMFsbTXjN7IgorSLDa0_zGdIY&s=10'
  ],
  'sach60': [
    'https://www.netabooks.vn/Data/Sites/1/Product/25796/nguyen-trai-quoc-am-thi-tap-1.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQv4izkVJ9XvyIjpbZHw9-wdCjlVJ3wtwlGPmFK-B_SVzMIMu8cyVP3278&s=10'
  ],
  'sach61': [
    'https://bizweb.dktcdn.net/thumb/1024x1024/100/422/960/products/qt-i4374.jpg?v=1631541128563',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZU9ys5zGlL9NmbGlpRp14Rziy3OdNgr3BNMMCEpQyMe-_sR87cq1wTS4L&s=10'
  ],
  'sach62': [
    'https://www.sachbaokhang.vn/uploads/files/2024/11/28/z6076742297308_c667a27b8d6667ad2b9944205c187caa.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSsN-iGT9eY0deARXADpkS3l8UOJ4xPMMgF6nEbs4bdv_HauKOf8f6f7bA&s=10'
  ],
  'sach63': [
    'https://cdn1.fahasa.com/media/catalog/product/i/m/image_128439.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTW2Mhrwpq7LFsEAuJiSHgXASiR0JdrTFNw-Xa6zvInSqw0f5R_HheB6JE&s=10'
  ],
  'sach64': [
    'https://www.netabooks.vn/Data/Sites/1/Product/40849/nhi-do-mai-tinh-tuyen.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbYamdczKCvvDFsUmv5ZULb9s0pzGGyb4XOSX4RcEBk4RkxkMxZAGm1JI&s=10'
  ],
  'sach65': [
    'https://cdn1.fahasa.com/media/flashmagazine/images/page_images/quan_am_thi_kinh___truyen_co_tich_viet_nam_dac_sac/2026_01_22_14_11_01_1-390x510.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqVPxUiqm6-3KAtngnkN7Du7RsKoVR3wzqvxEVhNUHZtZX_GSpZlcHDyqu&s=10'
  ],
  'sach66': [
    'https://revues.vietnamica.online/livres/wp-content/uploads/2023/02/featured_ANONYME-L-c-suc-tranh-cong-trad-par-Hoang-H-u-X-ng-et-A-de-R.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvwXPHGOUvJ01Uhj7cwgJ370KgT1Bw3yvtQCWF9K1f-zFQqvG_XeS37rQ&s=10'
  ],
  'sach67': [
    'https://www.sachbaokhang.vn/uploads/files/2023/10/07/z4761566735959_e20b9b01313a30511726836426b9fbcd.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRK0MvBXWVxobKPEw6amfjy_8SfZwB1jBq8X3a45ss5lK-5qJMXH7FplQVh&s=10'
  ],
  'sach68': [
    'https://bizweb.dktcdn.net/100/180/408/products/phu-bien-tap-luc-01-moi.jpg?v=1625389238127',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6Y22qFuFKlAqFrsdQ6lBmm7un-bmcOT2-Qw1j67BktR_vvzDew5xdoHU&s=10'
  ],
  'sach69': [
    'https://www.nxbtre.com.vn/Images/Read/nxbtre_kien-van-tieu-luc.pdf_page-1.png',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ29ATPzJxfUAtQ5fV6QrUXeDkZPaQw9S0UqUv2KS8RtqpS_FiBdvBPIps&s=10'
  ],
  'sach70': [
    'https://www.netabooks.vn/Data/Sites/1/Product/22859/gia-dinh-thanh-thong-chi.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSqasPYiFr9hCBSUcEcqNeCjY6aZJdwpEWRploRwilLgPxledSF3jxhCo&s=10'
  ],
  'sach71': [
    'https://www.nxbtre.com.vn/Images/Book/nxbtre_full_01342022_043448.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDAcUzcA5-P81YtGCSvuBAlyew-5Xx7IV-OjsiZ4iduMxretz9OwfcCtIu&s=10'
  ],
  'sach72': [
    'https://cdn1.fahasa.com/media/catalog/product/i/m/image_128435.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmklgegQQH2ebQcpi5ZX9b11FzQo4xQG4UV7aZoSkks1xl9vxWVbZ-E98&s=10'
  ],
  'sach73': [
    'https://bizweb.dktcdn.net/thumb/1024x1024/100/576/749/products/tu-sach-van-hoc-trong-nha-truong-tho-nguyen-khuyen-93f7609bd9fb4299a693b2ec90bce2b9.jpg?v=1760788324983',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsTokN4E-udoINdJFytobfNe1iwKuZwrrGptXo1Fi3UIJhKfh5EbrwF-Y&s=10'
  ],
  'sach74': [
    'https://bizweb.dktcdn.net/thumb/1024x1024/100/576/749/products/tu-sach-van-hoc-trong-nha-truong-tho-tran-te-xuong-1c6e8f37cb2d49feae91459f975b30ff.jpg?v=1760789062160',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMiCEyRzhZuXoZJDaECJYQjAnGNLP_azEW15ybjvU4nc9Ohj2swtSsCyI&s=10'
  ],
  'sach75': [
    'https://bizweb.dktcdn.net/thumb/1024x1024/100/422/960/products/img-8359.jpg?v=1630513103627',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR76DJEWHZdEGLBq7WdH0_9SwH5qJsCAwDWG7k6tP_tSBtMPzSXMu_HhwZz&s=10'
  ],
  'sach76': [
    'https://tusachcuaban.net/wp-content/uploads/2022/11/ngu-tieu-y-thuat-van-dap.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSydyT5LxNbuGmjTxb8cn95RMnic-co-crEA4jK052rk6B-DGEy7ZMxZwhe&s=10'
  ],
  'sach77': [
    'https://cdn1.fahasa.com/media/catalog/product/8/9/8935236437097.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-zruI8nz9c5PagAmOR4uqos3pNS7wdR6WvseUBTsaGb7UX36N61AeXGE&s=10'
  ],
  'sach78': [
    'https://openboox.vn/storage/books/nua-chung-xuan-1742037818.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSR-TU9sal6824ZErvFYRwpPaP6pmiy5KFmHlAzXe2G4UEs7RDLpclm580&s=10'
  ],
  'sach79': [
    'https://bdebooks.com/vi/wp-content/uploads/native/2026/10/gia-dinh-khai-hung.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjb5l04uhHFiwDhF_LzklD1jssKoCREA19b0Rcwq80toLjBX9QiROHCCR5&s=10'
  ],
  'sach80': [
    'https://www.netabooks.vn/Data/Sites/1/Product/49927/viet-nam-danh-tac-buom-trang.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_B8bvwn1DXKS0-QojCew8hkEHkZEgDLJml5w-zYS-4pSE2GNbM-0O-MDW&s=10'
  ],
  'sach81': [
    'https://cdn1.fahasa.com/media/catalog/product/8/9/8935236429832.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSn4v-bsizrkiwKlPctPPkFj0lBIa35A8CAC5usLZngwN5xPTk4uq_5ciKi&s=10'
  ],
  'sach82': [
    'https://cdn1.fahasa.com/media/catalog/product/8/9/8935236432030.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8qxWjhSrjD9UFfTXTcujFbLAxHcFvuo4V3qS-6amcJskp2EjB6fM5-Myy&s=10'
  ],
  'sach83': [
    'https://cdn.hstatic.net/products/200001055148/b_a-hai-_a-tr__b71b39c10a054fcda06fa620934f5774.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8ml5yeg9If-YqNV6kNYpJyr-2hXS4jai_2goAcGvUGEUP__8DO-YrPx0o&s=10'
  ],
  'sach84': [
    'https://bizweb.dktcdn.net/thumb/1024x1024/100/422/960/products/lmt06404.jpg?v=1629470950183',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLH-gsajGZswcTRPfsKxhwi9cA9wvUho_oqTvdFEX6ZAyW0yg9upjzAI8&s=10'
  ],
  'sach85': [
    'https://bizweb.dktcdn.net/thumb/1024x1024/100/370/339/products/4.jpg?v=1579080737847',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWNQoCkG0c_d21WNxwo8uJw8dxGOoA5L2vjY7ijiuGWM-aQsyuovFE-F4&s=10'
  ],
  'sach86': [
    'https://cdn1.fahasa.com/media/flashmagazine/images/page_images/nguoi_ngua_ngua_nguoi_tai_ban_2022/2025_06_12_17_04_45_1-390x510.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0bHFaoHbpK72GrnOShd7ijibriijB2UC-8YfMm7mLx-lGPOJtWEuovc8&s=10'
  ],
  'sach87': [
    'https://www.netabooks.vn/Data/Sites/1/Product/25946/vo-de.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRL6W5f5pMTWU_7x7H-avCfTJm_JxzQAUIrR5-3NWIni-vqNrskH83cRApj&s=10'
  ],
  'sach88': [
    'https://cdn1.fahasa.com/media/catalog/product/8/9/8935236431293.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEsGceM-TjDjJDtr5a8P3enNoYj7p4PzFT0ff_2EVIym4yvWxL24HmW0Q&s=10'
  ],
  'sach89': [
    'https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1631068512i/18716921.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwR6R7AGcDl4WV97Zu78hbzyWfNIZEN4gGlvXexHLDC5IlKAA69nmRX72f&s=10'
  ],
  'sach90': [
    'https://bizweb.dktcdn.net/100/567/082/products/9786043726848.jpg?v=1747325391487',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFgKs5_2Sq2Od7ZB73QmjCatnA9gCvT9vrKTaINigrYzCEzA-3KjCm5cQ&s=10'
  ],
  'sach91': [
    'https://cdn1.fahasa.com/media/flashmagazine/images/page_images/viec_lang___ngo_tat_to/2021_01_11_13_50_47_1-390x510.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBjj6TmoDv6nmNVcRw-GiWGTOaBtsdMQ6BQuZEje1zvVfpySrV0sKKU5k&s=10'
  ],
  'sach92': [
    'https://phunulamvien.org/wp-content/uploads/2019/05/tandanguyenkhachieu1.jpg?w=584',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnwGhbOq-05ddo7dp06IRwJf9cWAC4ACxddjGsCxR2SYgohauFFO9akPBW&s=10'
  ],
  'sach93': [
    'https://heritage.bnf.fr/france-vietnam/sites/default/files/96giac.png',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTp37zisy5pGbrz0eNmCLB_3VpBN_rqvbaqeaD3OSW9roSqupVqNiH6Tfs&s=10'
  ],
  'sach94': [
    'https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1629101908i/58784036.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpbq_vZ_pqm2eVN7y_YOJRz-NeugnQ8S78Lqu2Bf41JTlJZcgrRHYRNeNv&s=10'
  ],
  'sach95': [
    'https://bizweb.dktcdn.net/thumb/1024x1024/100/422/960/products/lmt06189.jpg?v=1629450230503',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWHB3C3_ghSmNfJCE5dZN0svJGJGFf8Upyg84HcRtILToBt-kXroJGbsRF&s=10'
  ],
  'sach96': [
    'https://product.hstatic.net/1000237375/product/thiet_ke_chua_co_ten__82__e3a4450a40df4ca8979b76c3a4de2267.png',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbB86y1nloHOKcVz0mkhSwPGh-MmINgGdFAFRt1sh5ybfm6iruoDscDEY&s=10'
  ],
  'sach97': [
    'https://upload.wikimedia.org/wikipedia/commons/2/2a/Le_Proc%C3%A8s_de_la_Colonisation_Fran%C3%A7aise.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYRKUEkWuY2GJfbHq85oKhYGnOUvKruLk0QsNZViWT0l_qMkxWS_vU2RE&s=10'
  ],
  'sach98': [
    'https://nxbhcm.com.vn/Image/Biasach/ngoncogioduaHBC.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7D12Ka-keW5mFguR75slAT9cbu45UjN6DYgeU1OgtV0NyD3LHxQVJTmo&s=10'
  ],
  'sach99': [
    'https://www.sachbaokhang.vn/uploads/files/2024/05/17/z5450413369191_a8a444d0ee48cd3a83cf7fa533ff22fa.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQL1D4OTHXOTXP1abIhG0Q8zcGIaJrhqk-jIQhfJfEgYPRZAeeLW32UHm4&s=10'
  ],
  'sach100': [
    'https://nxbhcm.com.vn/Image/Biasach/khoc-tham-cha-con-nghia-nang.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvm8H3wf9LdaBQ4jA354xEe7I843t2SdYZHgpSUkiViDcJoPSV_E7auKk&s=10'
  ],
  'sach101': [
    'https://bizweb.dktcdn.net/thumb/grande/100/180/408/products/con-nha-ngheo-bia.jpg?v=1725888119543',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8pkEJBUsH8LVk8u7bPik9GnHm7guztS-13MZAO6MhLUOkrMIEucNQd6Y&s=10'
  ],
  'sach102': [
    'https://cdn1.fahasa.com/media/catalog/product/8/9/8935236433648.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJ_fnKpKpZfCCr8XBwqAx72sIEADELckUV7BP64mY8HkU7YUmjXGB7AIxr&s=10'
  ],
  'sach103': [
    'https://nhungcuonsachhay.com/wp-content/uploads/2021/06/chan-dung-va-su-nghiep-nha-van-nam-cao.png',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaUvwS_Z6wv_i2kVKzFbLJD5CgzXjfYI9qW5TRM29b8FigyaomvVptXmY&s=10'
  ],
  'sach104': [
    'https://imgnvsk.vnanet.vn/MediaUpload/Medium/2023/11/04/c61d749020b511eaa5385be15307d9314-16-42-33.png',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqYZ4zXjEn4MSMLr-f7d-kmVHp8HCcouwT2RNJ5OgEEANV1EoLJenSCBo&s=10'
  ],
  'sach105': [
    'https://www.netabooks.vn/Data/Sites/1/Product/49757/viet-nam-danh-tac-chua-dan.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNebMrAbfiCJyUXsWD0LYKfd_J1EOvpcjZ38GuD5W62Smh-YM1rsCiac3x&s=10'
  ],
  'sach106': [
    'https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1321892590i/13090549.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRiUcfOc4ud01A0Uuow5Cwr5Dr40HUnLPOIs-yL11gSkO1RB57HdBFIW2jH&s=10'
  ],
  'sach107': [
    'https://imgv2-1-f.scribdassets.com/img/document/950682612/original/7513ec5b95/1?v=1',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTMlghelkjyv0Df3yiirc6QOz6Z7swKmNBYIr3rnvCrLe79GyPN91cBGBD&s=10'
  ],
  'sach108': [
    'https://product.hstatic.net/200000481913/product/01226644-6b28-4d46-ad99-08965192b6d7_6802408456134bbb8986a993d8246ca2_master.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcReyqbWYoWJYmAR4XPzMdDEV2wJYolHHPR_4fobVHJT3ySV-Lv7B_1K0Tk&s=10'
  ],
  'sach109': [
    'https://www.netabooks.vn/Data/Sites/1/Product/36234/tu-sach-van-hoc-trong-nha-truong-truyen-tay-bac.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSna1OUw-FZskAoJ4j7Jd8l920OyW7AkJrSYuOxusATYPpxT-V3KzObiw8&s=10'
  ],
  'sach110': [
    'https://www.netabooks.vn/Data/Sites/1/Product/20466/1.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFIIScLTTSS3lTSquRMnxehUli-eoBJADe31Q_HgCYoDwPR86tKahNz4U&s=10'
  ],
  'sach111': [
    'https://www.netabooks.vn/Data/Sites/1/Product/19168/thumbs/1.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCS5UKF5fVpcRAKRZ35E9SS2PKQVmkuHLI0nFHnkZ3yn_RduVLMD_Z8ZI&s=10'
  ],
  'sach112': [
    'https://cdn1.fahasa.com/media/catalog/product/8/9/8932000128441_1.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTn88oGukvSKpMgSrgykgglQaVTMrxPI_3OV6mL6IcSZi4mx92-fDM7Jfc&s=10'
  ],
  'sach113': [
    'https://www.netabooks.vn/Data/Sites/1/Product/21288/1.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQf53ATqgBzU4b2sdebehcY-jIVmebYh4yntHRRG2JJpJyMein-Ss9QbrUg&s=10'
  ],
  'sach114': [
    'https://product.hstatic.net/1000237375/product/thiet_ke_chua_co_ten__81__51d105537c8544b8945d7e1eb59d57fb.png',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDZrwOWddTTAeMAHGSQYBBj7QJQjyWeA-3KNcdqCDV4ovifNxVjA1W2Wg&s=10'
  ],
  'sach115': [
    'https://cdn1.fahasa.com/media/flashmagazine/images/page_images/kim_lan_tuyen_tap_2017/2021_08_27_12_01_15_1-390x510.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPniFWyyGgciAoaWII_5EEd4AAgDgeERrB2G1ZixJgZS-gdp0Jw60WMeia&s=10'
  ],
  'sach116': [
    'https://bizweb.dktcdn.net/100/576/749/products/song-mai-voi-thu-do-bia-2024-9812a82e478b4df387b988d50ec2d638.jpg?v=1760791244887',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1VAvKNAIyG8H4p7oLLStEXrUayjsR9IYWOig6ZzY_C1w_Yc6rFuVghZwO&s=10'
  ],
  'sach117': [
    'https://cdn1.fahasa.com/media/catalog/product/v/u/vu_nhu_to_1_2019_02_20_11_53_28.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcReoElTiHhjT8-sliuF11WlHWeKUhezsdYlCNGVhUEGTZGQsHOxU3GXI0Mp&s=10'
  ],
  'sach118': [
    'https://bizweb.dktcdn.net/thumb/grande/100/576/749/products/dan-gian-viet-nam-bia-an-duong-vuong-f6e177852134497db8edea88ec4f6747-b21361234a4a4262af25bb562273bcd1.jpg?v=1760792395027',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmhoWPVlfxUTZDxr6lB-z0wMW8PMv2U4WjimCG5VHDl5hxW4bK3Z3ROxk&s=10'
  ],
  'sach119': [
    'https://www.nxbtre.com.vn/Images/Book/nxbtre_full_25282019_042814.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXO7UxdGokvJ7iATQoprd3gBAdf9RmZMICGH4mUs90DKDQ024I5Wu2iWU&s=10'
  ],
  'sach120': [
    'https://www.nxbtre.com.vn/Images/Book/nxbtre_full_21002022_050042.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGclWiZNvj94enSI6vJXFvSQvjR1TFK4Dv6XHSxJ-2hAaMkOSNmWGeRa2e&s=10'
  ],
  'sach121': [
    'https://www.nxbtre.com.vn/Images/Book/nxbtre_full_10482022_114818.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcsRXyvqRER5Rr0flD5KzJ3GYWJuU-HLeyMc4DFimyg4DV6M6Lk9pjTF0_&s=10'
  ],
  'sach122': [
    'https://www.nxbtre.com.vn/Images/Book/nxbtre_full_03262024_092644.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRikrMuMGjnZJ3IsuiTPeqOOUKrHCNq-fGpPAezj7tNZAgcisZ_B6-6J1W5&s=10'
  ],
  'sach123': [
    'https://www.nxbtre.com.vn/Images/Book/NXBTreStoryFull_18202014_112010.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrgwireQObISU9JPuZuGf8Z8LDOHF17XIPEnEQPXeHqEr4EqMQXcTCmwKI&s=10'
  ],
  'sach124': [
    'https://www.nxbtre.com.vn/Images/Book/copy_21_NXBTreStoryFull_25472013_034711.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFBaT-KnYnz8j9v7mL1ErI1R9vgkfNDh59_4O26rI5QPfRMxEZTyOqK7Vm&s=10'
  ],
  'sach125': [
    'https://www.nxbtre.com.vn/Images/Book/copy_22_NXBTreStoryFull_03532014_045332.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDnkAdoMPIJ2Hpki6HtpVYN7FaA7Q6He-LyTTfEaz1n6BEZV7zDQWSEMtO&s=10'
  ],
  'sach126': [
    'https://www.nxbtre.com.vn/Images/Book/NXBTreStoryFull_25482013_034817.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTU8-BCwqvKSguKlPsHs1K7exskqi-Iyds4GSAnnKfXTl9WpdP2acXQLZs&s=10'
  ],
  'sach127': [
    'https://www.nxbtre.com.vn/Images/Book/copy_21_NXBTreStoryFull_04112014_021101.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSy5qutZEPo63ncxLGNjVLcwRkpjeD2TyQEGE9Tt-MF6LETcWhzYppkJ7ni&s=10'
  ],
  'sach128': [
    'https://www.nxbtre.com.vn/Images/Book/copy_21_NXBTreStoryFull_25422013_034215.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQcz0aNOHWfKkdoyczh5yK9i6YJMqakUZeG4A6RlxXHTnOdfUOqW56FQs&s=10'
  ],
  'sach129': [
    'https://www.nxbtre.com.vn/Images/Book/nxbtre_full_15202019_032031.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyGX70UY_ezJOYTmxIKRs8VjfgP2_jrtRrTIdRVdcwpfTcw-H-jR1nrFA&s=10'
  ],
  'sach130': [
    'https://cdn1.fahasa.com/media/catalog/product/8/9/8934974151630-2018_11.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLwXhHaF1-ZYQCX9LnIX9NOK6vADLT1j1HGb26exH1Cn7r8ljlaF9xz5gJ&s=10'
  ],
  'sach131': [
    'https://cdn1.fahasa.com/media/flashmagazine/images/page_images/co_hai_con_meo_ngoi_ben_cua_so_tai_ban_2018/2020_05_07_14_47_14_1-390x510.JPG',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSY0XZMcdb947B5fjGKhkbQZW8ZcHLoW9Rbyf-FW2NhGHJmL2bijodE9oy-&s=10'
  ],
  'sach132': [
    'https://www.nxbtre.com.vn/Images/Book/nxbtre_full_06212019_112110.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRP6zvybZRp6csXEzYRjNZP1apoiChGLwbBTJXe_HWA3eiDm7WWrmcw-Y4&s=10'
  ],
  'sach133': [
    'https://www.nxbtre.com.vn/Images/Book/nxbtre_full_18262023_102628.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuiMWhd9_V2Q3u8bJNGcxBm4FAYZ_SNMs7Bfe78gvFkvo0zqYMdsJZftpS&s=10'
  ],
  'sach134': [
    'https://www.nxbtre.com.vn/Images/Book/copy_21_NXBTreStoryFull_19242013_022408.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhA61oiXY78NeX1uEBZVQ1e-_I50Fv-5ZGgIEpe3NS7_Wi9V8yEEQ2Ii_t&s=10'
  ],
  'sach135': [
    'https://www.nxbtre.com.vn/Images/Book/copy_21_NXBTreStoryFull_19152013_021510.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRG0kpcIG0jXW8LcLC9n4DEvTG7AYb4VaUdtWXgnqQJAiqR7HVTyT9x0Rw&s=10'
  ],
  'sach136': [
    'https://www.nxbtre.com.vn/Images/Book/nxbtre_full_29162022_031642.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRO_NGcrUbMYYP2dSiqkBMwIHoukXxn1BT8li6fqzrtRc1WrVUv-sWlI-o&s=10'
  ],
  'sach137': [
    'https://cdn1.fahasa.com/media/catalog/product/q/u/quan_go_di_len__1_2018_11_16_11_02_50.JPG',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0dOcW29MTEZDyDmRdT18zPSbiA_Nf22f0nmT_p3I5_Jzx--AG-Ro-JpBT&s=10'
  ],
  'sach138': [
    'https://www.nxbtre.com.vn/Images/Book/copy_21_NXBTreStoryFull_05272014_082729.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIAr8y9Rgog-ef6PdAsR-ZnMDyJ0xpZQ7vQM46iMW94nKWFnYcZJ8je3U&s=10'
  ],
  'sach139': [
    'https://lh3.googleusercontent.com/ifqd52zW2Sbs0UmYlebBvJJWxosAlavhvZBzOFZXOBkqxPGEphsD0Wp5qqV39YjJjknkko_S6ZiVj3AgiNoxrgEqDAh5B5Pt-GLyD32jpZ-ty5kjpTRHU7aB8z_JWTxFIxin2T_GK-YcHIAv7a0IB6W0Xc0NZRquYr1ioUOlqIr2b4sZOYDaDCVPg58qc6BuxcMaIdbGI_RQFLH7fz0Dfc1V6U5fRz_XuTkFOcOIqgS8jxs6bW8THiQjocXurh47VaFxF585I36BiIr5Ed92jSE8evG2fAfXRjzboEG_Ha6-zd3mjc28jJzzOPWjqbQYBcAvTzKP5HhfS1y4jGD6quvqMwwOVOJ8F42X6gQwHb8mQJL9pOdJchXZ6Udi4LZplgTF_BHbEs3-rQ9FEditbn4aD5OFjv1fbYdQKFLIl7pdEMrvurNsqDD_jvcCPoyQnZDuBSLyw3g64jpBFH48r8LzJQmhXpe-B2P0lGOBKTNjYkQXhpHSplcV8uPdPusdtUg1gwfV1cyh9G-ZJOVo22MeREkcvaBWCMC3cav6JELnDzt-Suz1FGw9zS3O8yUFltK_r3a8s4otEvm5nkxmV7IJ15KIEHps8OFi3X712Cu5sb50Yi1EH9NoGzQ-Xs7t9DdcwQ0E0YUIRacsNmDe1hn9_N6Qy8aVEgUIksuvVoEpSc2XiRFSchas42XiFEaZAHXB_ypCS7aypB-vv8z_mvI0NQ=w357-h536-no',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZ9Mo7O-Zqg27U7nayx8iWe-Nm6H7laLxNyDTQY6EsDCPdZOeOVPsLYFh5&s=10'
  ],
  'sach140': [
    'https://voiz-prod.s3.cloud.cmctelecom.vn/uploads/avatar/filename/2285/webp_fec18b565358d75802098c5927e913490a897616.webp',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTNYrWoI0zGkWxE93scAwYOaRkjVFPyLJUcDSrM_JRncxX02kobf_AjXY&s=10'
  ],
  'sach141': [
    'https://archive.org/services/img/tang-sang-vo-quang/full/pct:200/0/default.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDKkkVpjN-nai8qKCAuVXnazPF5q-jAfZr6eLKAdcaepf-5u8g316Dk3zz&s=10'
  ],
  'sach142': [
    'https://www.thivien.net/attachment/MbxHnOq4fAnU7Oig8dFffQ.1504789031.webp',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTS5kR3NhMFaJh5760Ka-FhX01y2Qu5SrBtsHRNmm0Ysodg5d237bPZGks&s=10'
  ],
  'sach143': [
    'https://salt.tikicdn.com/cache/750x750/ts/product/7a/b4/75/8c6a3130971dd97f775b93ff66812f0a.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmf3NZMdw0Q9JuKK5jiTZRBuZ_92Ep_KvgdzJ6ekQysvnfAXf_FLNHgZk&s=10'
  ],
  'sach144': [
    'https://cdn1.fahasa.com/media/catalog/product/v/u/vuot-con-dao.png',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAa1lv3Tngv-Yckzo9FCBdGI6k036I_kFCQlsv-VLyyRys3v_qhfsdwcQ&s=10'
  ],
  'sach145': [
    'https://bizweb.dktcdn.net/100/576/749/products/cuoc-truy-tam-kho-vu-khi-bia-5a23ee5a9ce1485883f313aedd45aa2c.png?v=1760788768303',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgvFneMm5ZRcecRc2b-QLN_0weaY5iw2gl9s4XBrbOuI3J3Dk-9PesPvXF&s=10'
  ],
  'sach146': [
    'https://library.ans.edu.vn/wp-content/uploads/2025/03/102.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTYPnel8w_gaeJv7rJSI6gjZEOZyTDSzvAj7YrJhPYYOgt8CyppKtLJ3o&s=10'
  ],
  'sach147': [
    'https://imgv2-1-f.scribdassets.com/img/document/789550059/original/e2458e4845/1?v=1',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsPp_WmPKbMzEJAuy70W9W32GDID3D0_N7CC_U4lLDJ22d4B_funcKA6A&s=10'
  ],
  'sach148': [
    'https://bizweb.dktcdn.net/thumb/1024x1024/100/576/749/products/bau-troi-trong-qua-trung-bia-tb-2025-1e159ee6093e451db196745d018d1c67.jpg?v=1760789287467',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRItB6BuE-ph1llWkmL490LOMoPKO8AIiPTRrcsWI6KCVYrxP88XwkSzCew&s=10'
  ],
  'sach149': [
    'http://www.netabooks.vn/Data/Sites/1/Product/9386/1.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyAWtzOynE8V_YvO2pCSg-XoSlvMrDsihGbYYYrOW8NBZOrqknHIk14yCa&s=10'
  ],
  'sach150': [
    'http://www.netabooks.vn/Data/Sites/1/Product/26107/ty-quay-tap-2.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3FZPEm8T7TE6TjMzr4D0DbJS9m7Vju2gfm5yaIFeXC6_Xlirz6YEPNosW&s=10'
  ],
  'sach151': [
    'https://upload.wikimedia.org/wikipedia/vi/2/23/Than_dong_dat_viet.jpg?utm_source=vi.wikipedia.org&utm_campaign=index&utm_content=original',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEMYf7u4YYydFtpbeNYPTYaAPzgQWuGeAiE_1j0ppdUm4vJIT0_2vNh14&s=10'
  ],
  'sach152': [
    'https://bizweb.dktcdn.net/100/700/266/products/kho-t-ng-truy-n-c-t-ch-vn-13-1.jpg?v=1790225430710',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9-Muu10a7S_t_0ViIgaTlJ_wCmVLI4lLZuAwGCgGuCVINA8pJ7-b4Sgc&s=10'
  ],
  'sach153': [
    'https://bizweb.dktcdn.net/thumb/grande/100/576/749/products/co-tich-viet-nam-tam-cam-tai-ban-2022-6041f97a9f624fb9b7b871cebad976f8.png?v=1760789381407',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7x1yObbUSpjHSwAgKql4UCf6brnqmz3gEexUmdAb9TRoxC_meLDcqe_w&s=10'
  ],
  'sach154': [
    'https://bizweb.dktcdn.net/100/576/749/products/co-tich-viet-nam-su-tich-banh-chung-banh-day-tai-ban-2022-7957dc1cf2614ed4a34b346724bbb4b3-fa688ec6-86e6-49cb-90c0-080b8346419b.png?v=1786705759557',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRiqgnUCFRKkUmOdt6kZUCcq3WYMJS1sQNhOGN7erwUysTER1HCFOsdsETA&s=10'
  ],
  'sach155': [
    'https://bizweb.dktcdn.net/thumb/1024x1024/100/576/749/products/co-tich-viet-nam-cho-be-son-tinh-thuy-tinh-tb-2022-1bd229a7a02d40e895fcbb526f983948-828ecb37-8c1f-4f9c-9d38-8ea402cdef93.jpg?v=1783655969720',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsM-GSStNowGxaShWjZEtP6X5BlyzkuAG4CNF010LDsS4qJUePWlNoPY3r&s=10'
  ],
  'sach156': [
    'https://cdn1.fahasa.com/media/catalog/product/8/9/8935069924023.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSC3QdDn8F87aMQdpj73YHtK97kfd6F5gA7GnEc-fSZ-uKGBv7cTGcX-mx4&s=10'
  ],
  'sach157': [
    'https://cdn1.fahasa.com/media/catalog/product/8/9/8936067606119.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdEdfHThyee5ie4d6EHmloB618vvAK3u4nw-msO0qIXQKvq8LmIxkL5_TM&s=10'
  ],
  'sach158': [
    'https://bizweb.dktcdn.net/100/700/266/products/8935210230386-0.jpg?v=1791772590653',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTu_d4twsaCD98K54s4Z7en6qmGWtzxHre5kHTHb8NiH3cLYO1JDahcOs2w&s=10'
  ],
  'sach159': [
    'https://bizweb.dktcdn.net/thumb/1024x1024/100/576/749/products/2e62ed1a-6998-40a2-830c-1b181c6738d7.jpg?v=1775550428393',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRV2CpAicr2rAPjLaHTogRuWT7a71-MUMH5gm-TvbXgZWKuvpnolwdPnaZW&s=10'
  ],
  'sach160': [
    'https://www.nxbtre.com.vn/Images/Book/nxbtre_full_18042022_040404.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMBvZJWwH3-OQS_RkGxSJRcp8pxMVSsxcZonOICvrDQrdD43Xu8B5o9iY&s=10'
  ],
  'sach161': [
    'http://bizweb.dktcdn.net/thumb/grande/100/700/266/products/chudongtu.jpg?v=1790235616213',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVsR0A9ISyuRrzOLscQZJ9ZAaQPAY_Sl1Hqx62AnoWMNEQutd7rIC9EOCd&s=10'
  ],
  'sach162': [
    'https://cdn1.fahasa.com/media/catalog/product/8/9/8935069923958.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwxnq3FU9CAYrabdpJRuA7NqJgMMeyXKVRIPpX7KT0X9tRRyXlixShqtqr&s=10'
  ],
  'sach163': [
    'https://bizweb.dktcdn.net/thumb/1024x1024/100/576/749/products/tranh-truyen-dan-gian-vn-so-dua-tb-2025-6406c418db9641419f136d68f3f40494.jpg?v=1760788313167',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFmF1uCBHHLjjRxUbde_b3lTYI-nybPH07kL-TudLjPIst2hYptiTmfno&s=10'
  ],
  'sach164': [
    'https://product.hstatic.net/200000122283/product/untitled-7_9_10_59817808ee7c485e8ce28653fef5e7b2_grande.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuvw13uS-0PTS13eoruCBWyaZZSElMQ2-DFJoB9dY0af7CnFBD9ujsRhds&s=10'
  ],
  'sach165': [
    'https://cdn1.fahasa.com/media/flashmagazine/images/page_images/truyen_trang_quynh_tai_ban/2021_10_06_09_33_33_1-390x510.png',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRss8OtEqa07pHpiqaZLSxrXUaBbAjJ-XWjJ-dFIDyLb1IQanGI1OhH95Ho&s=10'
  ],
  'sach166': [
    'https://cdn1.fahasa.com/media/catalog/product/8/9/8935236425254.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScEtUnnJm-VjoqwOnUjA0R1LTxyQ-6LAJRE86UEZEyIdxVzcVxyg8A38zv&s=10'
  ],
  'sach167': [
    'https://cdn1.fahasa.com/media/catalog/product/9/7/9786043613667.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIuq2HGXX0KgY_zFCmftCVuLD5exM7kPQk9oGK3-GDrWuTTe8WYGsRhL0&s=10'
  ],
  'sach168': [
    'https://product.hstatic.net/200000017360/product/dongdaovn_bia_c9998ab8747e4a998f7690db76bb8f48.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNzFFo2Z0KbpJZp5JSV73ydik5EkkMrcAe0MxMOIxOiymg08juzpa7j60&s=10'
  ],
  'sach169': [
    'https://cdn1.fahasa.com/media/catalog/product/8/9/8935236428828.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRu4y0nhh31dDR3mkfYaHBAks9ouCUPaaNxYlQYcSruxqFBp-UyWmpTaK-4&s=10'
  ],
  'sach170': [
    'https://cdn1.fahasa.com/media/catalog/product/z/5/z5474099952797_ebceba9b550d7b9756418f46e72ed270_1_.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPFtlx_tplm8eQdlaS8p27jMA37ej8t7gHnllV2ni94ZlsmncBPD0V9Q&s=10'
  ],
  'sach171': [
    'https://www.nxbtre.com.vn/Images/Book/NXBTreStoryFull_19242015_102435.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIs6CIIbe69NtmDwR9fdKcTjoX7M1rTw1UjO2OauHV85RjM2LrXFJresTi&s=10'
  ],
  'sach172': [
    'https://cdn1.fahasa.com/media/catalog/product/n/x/nxbtre_full_11332023_113311.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgPJI7Ds3zHGFN0VHAunuVoM9Z3OjFcvDVPk3zolryS-4ld4VoEtIncybA&s=10'
  ],
  'sach173': [
    'https://www.nxbtre.com.vn/Images/Book/nxbtre_full_12532024_105320.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTj-enAJS5u3at63pA4ny84V_rALGK8Hs_z-TnrG4bJzmkIYwxXaH6_6dU&s=10'
  ],
  'sach174': [
    'https://cdn1.fahasa.com/media/flashmagazine/images/page_images/truoc_vong_chung_ket_tai_ban_2019/2021_06_08_15_57_40_1-390x510.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMVjyRn8eah4ana2VCcP-MZhHJ4xstuXArg1qzHUg_Qo_DZgGKW0HDkGI&s=10'
  ],
  'sach175': [
    'http://bizweb.dktcdn.net/thumb/grande/100/567/082/products/8934974177937.jpg?v=1747326329047',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSipb9ncviI0fA3LPkPg6ZauVrx6D1bMK-N4446tl2eK8NpvKT8sFdQVBo&s=10'
  ],
  'sach176': [
    'https://www.nxbtre.com.vn/Images/Book/nxbtre_full_17102022_021005.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS61W88DuWncawFZSWupmfhSkmKcvi4L-ANM7bcInONsWQ4S6xCVMhs0H3G&s=10'
  ],
  'sach177': [
    'https://vcdn1-giaitri.vnecdn.net/2023/03/29/khong-co-vua-8747-1680055255.jpg?w=1020&h=0&q=100&dpr=2&fit=crop&s=QJRdirBWQsLmOIqo6AewOg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTqzwm5IlztT5X_WjhPMtYLSEgClHxkdiWGg6fEFa29s1-ZFVXJtTmPF80&s=10'
  ],
  'sach178': [
    'https://sach.baikiemtra.com/uploads/book/muoi-cua-rung/muoi-cua-rung.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShU5y-CdorRKHN7X4Bw61T1iXemoVikrasZ4PUmNOTP074Z6JA_TawM8-F&s=10'
  ],
  'sach179': [
    'https://www.nxbtre.com.vn/Images/Book/nxbtre_full_23412017_104127.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRD29ycRqKD7-plaU5v_BTyKaJDPOLqcwDFH5M_nww07jEoZZDYJPPmWdk&s=10'
  ],
  'sach180': [
    'https://cdnm.heyzine.com/files/uploaded/v2/111000b74a55fe5d9d55a637d33fb789f40e67bd.pdf-thumb.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSh_qZJX8AuGVEt6L-i0eje9h7ceZBjDyxQ1le_xh-NRyUFKeGqpVhGBy0m&s=10'
  ],
  'sach181': [
    'https://file3.qdnd.vn/data/images/14/2025/12/19/upload_2343/7.jpg?dpi=150&quality=100&w=870',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7ZlO5sM5dKmUadVz3KtBuGVF8dLqKyz0Pw4DvocRkC2CmXi_PUJtHGko&s=10'
  ],
  'sach182': [
    'https://bizweb.dktcdn.net/thumb/1024x1024/100/370/339/products/mua-lac-bia1.jpg?v=1587742062123',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTG1hWGEmk7McPS8y9d87KRBy19bSLCxqQA9rUZV8amGgAOXnahAMfGybI&s=10'
  ],
  'sach183': [
    'https://bizweb.dktcdn.net/100/370/339/products/gap-go-cuoi-nam-bia-1-550c0860-1d43-432c-8298-869cc0cd46b7.jpg?v=1588041511230',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQodTMd8DhioUG55PoNjBCjIOjTkjmH2onYidNHzycI21ceXSl76B1MDtk&s=10'
  ],
  'sach184': [
    'https://bizweb.dktcdn.net/100/370/339/products/mot-nguoi-ha-noi-bia1-2ff1ef54-861b-4abf-82f6-89a159143439.jpg?v=1587739818387',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTe79w0IKmEbLpHllTuXa0jihEpzK2uJycrTdo3nCwFmilYDG72juyLgzg&s=10'
  ],
  'sach185': [
    'https://duongvan.com/wp-content/uploads/2026/09/Nguyen-thi-thu-hue-tranh-Khuc-thanh-Binh-vanvn.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPH_uAOuL7TGdS8aFncAjUSdK9I4RpGyNVaTgw9YzbM1cLHZc_rH0f01M&s=10'
  ],
  'sach186': [
    'https://cdn1.fahasa.com/media/catalog/product/z/6/z6842564007813_9911fc3534a768c72dc302a48bc41eab.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzlPdpeL8-LpEv31qZbtiOOc-XsoySHRrhGL_CxlbyZKf0BqAMIDauDAb6&s=10'
  ],
  'sach187': [
    'https://bookbuy.vn/Res/Images/Product/nhung-ngoi-sao-xa-xoi_52416_1.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNQttUgRpKvgmPLXtIFmfuiUKbfi7ODm_QSEPa66QTKI3oa9J30xM2Pqtd&s=10'
  ],
  'sach188': [
    'https://cdn1.fahasa.com/media/flashmagazine/images/page_images/dam_cuoi_khong_co_giay_gia_thu/2020_05_27_14_46_18_1-390x510.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQe0XBWt8gfc5jfHZOdiFfCe4a2kUHFP6O_cifX1l8BlT27srdwH17ltdK5&s=10'
  ],
  'sach189': [
    'https://vietmessenger.com/books/covers/benkiaboaovong.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCKghZMjMfFjggYEnAkTpju6frnJeQKTzZZdXrm6Rhuv5NX_FsqAx6E-o&s=10'
  ],
  'sach190': [
    'https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1536790076i/16070317.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCmTpMmPPpo4SZV6DelX_hrtZ4AURjUYrUwYbwEB42C6vBh_ijXLnRrttn&s=10'
  ],
  'sach191': [
    'https://www.nxbtre.com.vn/Images/Book/nxbtre_full_15212021_112150.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcHtXlWFfuBsfepuMB2amDPrdCZ4Nf7vVeWHH_r1mVMR268r6Bs2SKfWk&s=10'
  ],
  'sach192': [
    'http://www.netabooks.vn/Data/Sites/1/Product/76713/water-a-chronicle.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1q9AbwtvwHVoMlcI8gSMihq1LVu0D2th4MoM0ag21KzThpT1SB3BKREY&s=10'
  ],
  'sach193': [
    'https://vannghedanang.org.vn/app/upload/post/2015-06-18/20150618083721_8b_objw.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgEOnbvdkUQldrLsq0SPL6DkaOJe4C9oTcLSgWCMBexCylpqqYy04Oi3Cl&s=10'
  ],
  'sach194': [
    'http://www.netabooks.vn/Data/Sites/1/Product/24262/dong-tam-long-1.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNClS1K53_SYuza6JYyMGGOqBrYkNZLlejZHXxqS25xuxWFxKkwSyiAc2q&s=10'
  ],
  'sach195': [
    'http://www.netabooks.vn/Data/Sites/1/Product/3168/1.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8eknL9H-1AUiSl56eJCFtKqRTO-PSgcRxBxPWuZSmlPA4msD-PeVVOTw&s=10'
  ],
  'sach196': [
    'https://vietmessenger.com/books/covers/thiensu.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJ1GHfL6GD1yywtpcMrDUBLMtZODZb-qgpmNoywOk31IwLsUVgyg9zFuC_&s=10'
  ],
  'sach197': [
    'https://www.nxbtre.com.vn/Images/Book/nxbtre_full_15002024_040012.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5JnlpfWCnxVtG7QiwHXltbvJdpXN5Nv4Rm_EB546awu-nEtNZQmfZssw&s=10'
  ],
  'sach198': [
    'https://www.nxbtre.com.vn/Images/Book/nxbtre_full_27312023_033117.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShu8ufl1XiiQvdDYxfLgbSFYSmjgxCRkyBveVi7hE2XT9PLLehjqn14Yb8&s=10'
  ],
  'sach199': [
    'https://khosachcu.com/image/cache/data/Sach-Xua/dua-con-cua-dat-2-390x525.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAUzAayV2BTYLoo8JzIuE7FdSm3iPDd71QfpYIr5F8HbykO_wQAI_ZPKuH&s=10'
  ],
  'sach200': [
    'https://salt.tikicdn.com/cache/w300/media/catalog/product/t/%20/t%20nuoc%20dung%20len.u2673.d20160829.t091556.835553.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5mHLIIVXAKdW6a0kDoOofRIOsvP9NNsaSmzeFj8pl76Yvqy7jhgyvS3s&s=10'
  ],
  'sach201': [
    'https://307a0e78.vws.vegacdn.vn/view/v2/image/img.fm_audio_book/0/0/0/2114.jpg?v=2&w=480&h=700',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMSYAReLo3r030cVEuNUDvufmBpwh6fnL7EhNgQ_s-6DGbf6h3kRkRkmQ&s=10'
  ],
  'sach202': [
    'https://cdn1.fahasa.com/media/catalog/product/a/n/an_may_di_vang_1_2018_07_25_15_16_53.JPG',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSR5nOemTzvnKLLR-6ClJZ7w-kNS8-8biT4q-yiPP_1Z7qqlKS9BfDXVC4&s=10'
  ],
  'sach203': [
    'https://www.nxbtre.com.vn/Images/Book/NXBTreStoryFull_28042014_050439.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2WiiFgR3olgptDucOc50QduUYc_BZTP_30BEa1xgOiDUtlyIPvE-csf1R&s=10'
  ],
  'sach204': [
    'http://www.netabooks.vn/Data/Sites/1/Product/13320/ho-quy-ly.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSy1DX4DXSPL-hjubbHNWmlx1UbL7SrpJu64ejJ-hFu1EoJhO8WP4mx_kE&s=10'
  ],
  'sach205': [
    'http://www.netabooks.vn/Data/Sites/1/Product/18360/mau-thuong-ngan.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIjY6UIvUNIU2ZbuZpcPZ4YH_PacR4IEtaMtJbygArf0Pw0NFo8AFbFClO&s=10'
  ],
  'sach206': [
    'https://www.nxbtre.com.vn/Images/Book/NXBTreStoryFull_07192013_111939.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNIolHobHd9SALY2dyMz3jIjHABUB3JpYBmLpKIFf4cHYlFKvYxvfsAvw&s=10'
  ],
  'sach207': [
    'https://www.netabooks.vn/Data/Sites/1/Product/7750/1.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQg7sSQTluExWuYikqWs46tP3x6rEpZMGJpgjAihON5CO6LHiYLBf7ztHU&s=10'
  ],
  'sach208': [
    'https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1630662812i/16764384.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-haN1VLso_werFULTC4h54p8hGKcCfqFYUwOv_BsiqM0U90EH0JLImRqI&s=10'
  ],
  'sach209': [
    'https://www.nxbtre.com.vn/Images/Book/NXBTreStoryFull_27302013_093014.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSIlsQq-Vy1LUpeuTG_TS2J96Ow1aU-_sbz4j-Aa71hIfz9VulHIPGf8Q&s=10'
  ],
  'sach210': [
    'https://www.nxbtre.com.vn/Images/Book/NXBTreStoryFull_06242015_042445.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTG59Y8hZqlBNuhEv67d4Eq5H6LwfrqwZUMZ9883UI2eQC4VfW8Sxrobop&s=10'
  ],
  'sach211': [
    'http://www.netabooks.vn/Data/Sites/1/Product/47446/chinatown-tieu-thuyet.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbMQF7_GZ_e_x1Fg97kAcPzsY_mOcYvrXnp-w1Ybk3P2zdSq0FC-VLJve9&s=10'
  ],
  'sach212': [
    'https://vietmessenger.com/books/covers/cai.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpg5MOeFL7-v_ivnE5c5HpoGbSSPX45VtBGrKXMG4NyEu_wTdSfQ0lN54&s=10'
  ],
  'sach213': [
    'https://cdn1.fahasa.com/media/catalog/product/8/9/8935236408363.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHuDRcRsbceQdYpInhP7L4mPSAngX21N64JLDRBzwW7dI2A-cwJBNvv5Sj&s=10'
  ],
  'sach214': [
    'https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1630488109i/13444980.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRaVEFjh07BR8fv3JhkKA-NYKZyl7K2eEv8i9MyBZsgwEWo1ZUzYCBh4Rw&s=10'
  ],
  'sach215': [
    'https://product.hstatic.net/200000481913/product/cc2e1f69-630d-47b3-a908-a7b8f9ade2b2_5a9162cb1e114fc48795cb3bee4497aa.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlRfsicDEiozeSzHBgiZhAygL242-JsSwMe7WQxxzzAUUFJc0UCyryST5Y&s=10'
  ],
  'sach216': [
    'https://www.thivien.net/attachment/ixCK5ZaMT1UXPCst59HVNg.1539060273.webp',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5xVO6H5Z6lFrgiQMLFYD0NzP_4wsft3pcqE4I2ah3yHZG8x7nVUeO8IU&s=10'
  ],
  'sach217': [
    'https://cdn1.fahasa.com/media/catalog/product/h/h/hh_bia_tho_xuan_dieu_b1.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6G_RbbMPrn-vEVqDOZZPKIlOLN9aEuoJLTF6sZU5F77zv_L3qjCC2Bes&s=10'
  ],
  'sach218': [
    'https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1545382605i/22469997.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRakAqsmS6v6Ce_TPw-C8W_QoNifNe3Of4WDD8QhWwvOvv0sMaU_x5dYjgZ&s=10'
  ],
  'sach219': [
    'https://www.thivien.net/attachment/nc9E1kNMEcFCAFrJ81KHYA.1573764782.webp',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHFAqPdmMF4cZ8q-5Gw_DRzcer9gDOrwA2xI0zzhp38FhBxL653xpTICA&s=10'
  ],
  'sach220': [
    'https://vanhoavaphattrien.vn/zoom-share/1200x630/uploads/images/2021/11/06/ngay-mai-troi-lai-sang-1636202003.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQS0g_0E9-F-Wed8jYd-ke70V7Rvgp7yICVhcckSCPely0vnhSOkIORHF69&s=10'
  ],
  'sach221': [
    'https://www.sachbaokhang.vn/uploads/files/2026/01/12/614031715_1567456071118235_5939044746252932805_n.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRARXjnh5IePdLUkRFZaw59d1I6H_m4zfpnv_9AMBEuCNeq1iOUG3iOF2OA&s=10'
  ],
  'sach222': [
    'https://www.thivien.net/attachment/WvSl1YuybYWbXEZaQ0sdLw.1629647220.webp',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlS6RkgzFFKiobBI7oDQAtIwBgi8Xr6A200HPznMsUhXB5H7T4Cb5tniA&s=10'
  ],
  'sach223': [
    'https://www.thivien.net/attachment/zchWGW2-bFjwszzMztE9dQ.1731340158.webp',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRn6Y0FQsCgf0uucHvQL9ae16BFt77jb4-aTk-NdVUHoj5QNvz20S0-P9dO&s=10'
  ],
  'sach224': [
    'https://lh3.googleusercontent.com/ILw_UgHDqwNUGQmhmQ3OUi4h69CGo3X0KHKycthTpbmQUZNhBHvby6frlIkzixn7HnFviwIPZd-2WNTURpVnQsrVai_UVFuK2_TPzOIeuzLsHnoYw3zruGeQBJhrgiaO78dmDlDEDZtVNgoO_9iYg9JTfvlDzK7w4K1BkX4sC7O94d5N6seRJ_FR88B8ZJceH7lOpHshlC5J7V7XfxjCQst-a-rnnnPMrgTvofGUXGHY3RhhOzctSUYMttCMTGlwG0enTJMeRgy9oCGDevYBWjm_Py-XgalspUoKGLm9MQg8E8lOyxBEhD5kdsky-LYEIqo8njaVBJrCi75gCprQZ7fGksTfkn36BtY7Cb88pkz6oYMQ4QzYOCDANsnxNfDgT6boU8QVNQQYeoGQdYBqe3x-gdEl_Hkdife6h4KqZERKRW4Jd8eInVCaIpfSqkapXBORfWdDQb6a1KtenWFnBl8EToO8K-W3ys0bYpqM-ts4vbQWDaeJBu6XD_IY7a4FZYGHMlXsqMJcAsLYqPeFWjofWkV38yS--kacQuc2oSbkk7cNR3hx2stShZDoFL0QIAtO8w29OPziVgujkPHM8E7tE_B_tEnZ_AJSldPyM6RwqszP92vsMO8G4qBTOvaOg4ZwcKpXsfbAG8MEvrVZlGcBjBjjD4E2hlSxAUvu-7u0DVPV7i0QzukYVV10bn6UzwMdI0hNU949j22El5yn9GTyqg=w369-h555-no',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9oJy602iS58aZjOXQhvKfj0IVKE54xJMhzBQ1JRzs8E983N1OYkpOpmA9&s=10'
  ],
  'sach225': [
    'http://product.hstatic.net/200000481913/product/d6395ce8-30c7-4fb3-8a86-cc5af24262d0_5b7e3f682d8d4b37ab5d6a01013616d5_master.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMUlzmWIbe1dN_MHm7Gli3aHdpu5bplqNVMBh927M5SFXYe3wSH-9hcgwZ&s=10'
  ],
  'sach226': [
    'https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1630858450i/22470029.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRI03yhcQhzxx0Vay_J9FP9E5TnyuYqqcLLtt_FRtkdC3B0wlo8X9s2uM7G&s=10'
  ],
  'sach227': [
    'https://bizweb.dktcdn.net/100/576/749/products/thi-nhan-viet-nam-bia-aefb5d3ef4294a84ae4508619781ad16.jpg?v=1760790351077',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSbiSRyv69rWAub4UxLFav9gxhAQsCnodiwLHOJZ_bo4jmNoHcqwFxyVdO&s=10'
  ],
  'sach228': [
    'https://upload.wikimedia.org/wikipedia/vi/2/28/Mau_tim_hoa_sim.jpeg?utm_source=vi.wikipedia.org&utm_campaign=index&utm_content=original',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxi7rJxT-J2-ylsFuR72a4r2_wf0ZVcoy8OqSv7Ylzy926S72s3Rrwdd8&s=10'
  ],
  'sach229': [
    'http://cdn.hstatic.net/products/200000481913/ec612cbf-0dc5-4e6f-a465-74b3b10764ea_b8f71acc803d4da7895e30a0d4d86e6c_master.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSy0aQEj5lbU6jOtXVA9exQCWJwogu4OFxTZaCH56L0-HNfaxysrMxABV0&s=10'
  ],
  'sach230': [
    'http://www1.rfi.fr/actuvi/images/123/BENKIASONGDUONG_432.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtia1-saCjU_MlCtVTfiLKLG-YiOaVj1a7ojMWjvTbc1SAeve5mwF0nLcf&s=10'
  ],
  'sach231': [
    'https://letrandieuthu.com/wp-content/uploads/2024/12/Bai-dang-Instagram-Trang-Xanh-duong-Phong-cach-Tap-trung-hinh-anh-32.png',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKJWe9-9pKRqx-fJQR1JO50P9f9OAPJoPYHWxNXaO6hq2d-kvVfaMEnHI&s=10'
  ],
  'sach232': [
    'https://bbt.1cdn.vn/2024/07/05/bia-sach-pham-tien-duat.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJDyPMw1wsdns5G8Q2XeFLsbY4d1Kwzy9fRXw1TR3Wj7pWeFLdxAlvb8w&s=10'
  ],
  'sach233': [
    'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgOF41VIG6RQ9lTWYAEiPc1HuYOgLKfzeeKR6HkREOlkhTjuVjBhCshCn8o7raUmD1FmJHFHeriQedMw4Dkt1r_Hr4BAG6ad3_o4sIESbmXffiuZDh5g7BHKABH1V_8rQSSwg8WXa6rgxk/s1600/Nghen+Ngao.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-TZABndPTTDiIDi78MT0WxLoyhy_CQtVJAmnWVv7xiOOG1zbqNi90A68&s=10'
  ],
  'sach234': [
    'https://vietbooks.info/attachments/upload_2024-10-14_8-55-13-png.41444/',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSe5Ks929inJRZeNzilsCn6CgtROBYAhaRyCvmfs_LSUaW1up1CM541CQ4&s=10'
  ],
  'sach235': [
    'https://vietbooks.info/attachments/upload_2023-7-1_21-7-24-png.23955/',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJqaDPWGph2cvMMZwZiWQW9AZj1dK-hJDPZqz9pgmGu6Be0RdYLVeZYA4&s=10'
  ],
  'sach236': [
    'https://cdn2.tuoitre.vn/thumb_w/730/471584752817336320/2025/8/13/base64-1755070980251411077982.jpeg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnXrESNkjlb8kT29uPRLoPDkph0LSOQq0xXhFFbyUrMCmy0prFwsvqbHWY&s=10'
  ],
  'sach237': [
    'https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1587531228i/53242309.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQQgSdff3h0QQJqdgNDo27Nrs869XtSmZLxi9O_yHvL8_OmTAhfi5ERu36&s=10'
  ],
  'sach238': [
    'https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1587534696i/53242439.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPwlc6wzCwCwQLLPYfoPFtH8H0OY6abYJx9bUYGM38PXmfTAmnl9tVQ876&s=10'
  ],
  'sach239': [
    'https://vietbooks.info/attachments/upload_2023-8-10_12-25-12-png.25441/',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoKP-4sSJ1wdkunPVrGqOHnlo6GZj7eUa16U0T6hvjbpfWliylFNc5L8nE&s=10'
  ],
  'sach240': [
    'https://cdn2.tuoitre.vn/nld/Images/Uploaded/Share/2010/05/12/8-9-THO.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIhk_Xlj2Qe2Sl21F6DuN_G_UZBBqlF90JRFcT8MHEMN_xA9sjFJ8xcqO3&s=10'
  ],
  'sach241': [
    'https://bizweb.dktcdn.net/100/576/749/products/hon-truong-ba-da-hang-thit-bia-1-df99817b0c1b41f592979f558f8aaba3-974f6137-9210-413f-b755-2c79290bdf8c.jpg?v=1773630925313',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXEl2EhceG9dyiRZCio_vLkNRDO4BHN_UYmxjDaKCp77Ko7BW631wTtbm8&s=10'
  ],
  'sach242': [
    'https://thanhnien.mediacdn.vn/Uploaded/2014/Pictures201411/Le_Quan/anhmh17/sachggg.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQE5rtG-dr_rCnLr9-NYq-2BJKGj3Tz8yZY0aXiDy-m5CF6ELxFz_4wkpih&s=10'
  ],
  'sach243': [
    'https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1587536931i/53242549.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvpj4NCn6rA4FeZxGXLu5eXh5u2-uevqJM_lR3GFHoJXCX3m422WtPucA&s=10'
  ],
  'sach244': [
    'https://vienngocquy.com/wp-content/uploads/2025/02/1.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUjovQ_SeipyyN2LaiF1eB2YekC-0DXlZrUMWLA5a0RS4Z7SwSkZJzHlYb&s=10'
  ],
  'sach245': [
    'http://product.hstatic.net/200000481913/product/08e3a291-b199-4275-84a6-bb88c4f55e05_bc5570185b4c4fb59ea4f1d56a4500ff_master.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqNXMMje-UhbreEa4ctP3ZioZhZmGJ3J-e85Kxvgnk5WbJxRtcvgaKo05V&s=10'
  ],
  'sach246': [
    'https://khosachcu.com/image/cache/data/Sach-Cu/mot-coi-trinh-cong-son-390x525.JPG',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0gcV7-izC0_DemKmy-h9_yk8T9KnRZ_KsgVvAbnYv6sD6PEgSCdkOze4&s=10'
  ],
  'sach247': [
    'https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1495635816i/32521178.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSavZw8GcGOnNsqml1ehIVfZws7PalsMJg0Qxzdef2NC06_EnNmLlsliLU&s=10'
  ],
  'sach248': [
    'https://www.nxbtre.com.vn/Images/Book/nxbtre_full_15512022_025122.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpp-T07SiKbwSPnHVn2C1WQa17od4cU99_TGatR17Fq_LKhOV0FqktYXY&s=10'
  ],
  'sach249': [
    'https://cdn1.fahasa.com/media/flashmagazine/images/page_images/xach_ba_lo_len_va_di___tap_1___chau_a_la_nha_dung_khoc/2021_06_23_11_06_35_1-390x510.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbGIPIgpi-SokaSiEo27DBw26C-HGoET5KX85CX5wEp6YINwCx1alwwx8z&s=10'
  ],
  'sach250': [
    'https://cdn1.fahasa.com/media/catalog/product/8/9/8935230012467.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBgdMF-bHdKHTIJGTMwIJ9Nzql5b8NwCIu078gHhCCG0rUj-VmXTeFZUuF&s=10'
  ],
  'sach1-trong': [
    'https://cdn1.fahasa.com/media/flashmagazine/images/page_images/de_men_phieu_luu_ky_tai_ban/2023_01_16_08_24_27_4-390x510.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSB2JL0zxrQ8YnTsX_sSeBMjyN5XhxCA_YubOkbuGz-vetQSjoI5gF-cxx&s=10'
  ],
  'sach2-trong': [
    'https://www.fahasa.com/blog/wp-content/uploads/2025/03/cho-toi-xin-1-ve-di-tuoi-tho-dai-dien.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQ79AtQBrz7kl1J5U6LxkEtsNDMS1HHNvugb5a7BBHpY9PxDi8Y2-hKsQ&s=10'
  ],
  'sach3-trong': [
    'https://cdn1.fahasa.com/media/flashmagazine/images/page_images/toi_thay_hoa_vang_tren_co_xanh_ban_in_moi___2018/2023_02_01_09_23_36_2-390x510.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyQW03h58ZwPCdkn87VKsI_GNDm357OWUfeG8KYjAoBPTI21RHaxtGSg6Y&s=10'
  ],
  'sach4-trong': [
    'https://static.ybox.vn/2019/11/5/1575011309733-m%E1%BA%AFt%20bi%E1%BA%BFc.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQepmXYGbhYAzDZfttM7DuKKsT4t9MmLlE4-_zoJl2cOfrShR7SxH0uqM&s=10'
  ],
  'sach7-trong': [
    'https://product.hstatic.net/1000237375/product/_mg_0234_c4fb50b7307940c0a675a41bd8187ce9.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgaxWlmHW3ZKj_4fYvGNKh12CYjsIdYw2euDtcCKVcj78_7DEm4Fx8048&s=10'
  ],
  'sach8-trong': [
    'https://www.netabooks.vn/Data/Sites/1/Product/69344/dat-rung-phuong-nam-phien-ban-dien-anh-4.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRIrxuDtLVGUGyA9sRO1nUElaZ74rMzKKveyHDMUS2VwvD8SUA6oqmNTKh&s=10'
  ],
  'sach11-trong': [
    'https://cdnphoto.dantri.com.vn/7e4xeoIRQUMCypQRikKjvlmbnFM=/thumb_w/960/2020/07/24/truyenkieu-4-1595559516302.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7Zf6-NkCCCANlaE6GuiiQTFrpQeoPDBX1t9BtB_MCKuVCj8gUw7WXV37E&s=10'
  ],
  'sach13-trong': [
    'https://cdn2.tuoitre.vn/thumb_w/730/471584752817336320/2024/7/16/749deb24fa9958c70188-1721133634615665977986.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT31yo5p0PfqJ-7_DbNHSt8ucHEl0SDrneUiXhmHE87FJH66TaYfCiY9QA&s=10'
  ]
};

const TRONG_POOL = [
  ['https://cdn1.fahasa.com/media/flashmagazine/images/page_images/de_men_phieu_luu_ky_tai_ban/2023_01_16_08_24_27_4-390x510.jpg', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSB2JL0zxrQ8YnTsX_sSeBMjyN5XhxCA_YubOkbuGz-vetQSjoI5gF-cxx&s=10'],
  ['https://www.fahasa.com/blog/wp-content/uploads/2025/03/cho-toi-xin-1-ve-di-tuoi-tho-dai-dien.jpg', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQ79AtQBrz7kl1J5U6LxkEtsNDMS1HHNvugb5a7BBHpY9PxDi8Y2-hKsQ&s=10'],
  ['https://cdn1.fahasa.com/media/flashmagazine/images/page_images/toi_thay_hoa_vang_tren_co_xanh_ban_in_moi___2018/2023_02_01_09_23_36_2-390x510.jpg', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyQW03h58ZwPCdkn87VKsI_GNDm357OWUfeG8KYjAoBPTI21RHaxtGSg6Y&s=10'],
  ['https://static.ybox.vn/2019/11/5/1575011309733-m%E1%BA%AFt%20bi%E1%BA%BFc.jpg', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQepmXYGbhYAzDZfttM7DuKKsT4t9MmLlE4-_zoJl2cOfrShR7SxH0uqM&s=10'],
  ['https://product.hstatic.net/1000237375/product/_mg_0234_c4fb50b7307940c0a675a41bd8187ce9.jpg', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgaxWlmHW3ZKj_4fYvGNKh12CYjsIdYw2euDtcCKVcj78_7DEm4Fx8048&s=10'],
  ['https://www.netabooks.vn/Data/Sites/1/Product/69344/dat-rung-phuong-nam-phien-ban-dien-anh-4.jpg', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRIrxuDtLVGUGyA9sRO1nUElaZ74rMzKKveyHDMUS2VwvD8SUA6oqmNTKh&s=10'],
  ['https://cdnphoto.dantri.com.vn/7e4xeoIRQUMCypQRikKjvlmbnFM=/thumb_w/960/2020/07/24/truyenkieu-4-1595559516302.jpg', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7Zf6-NkCCCANlaE6GuiiQTFrpQeoPDBX1t9BtB_MCKuVCj8gUw7WXV37E&s=10'],
  ['https://cdn2.tuoitre.vn/thumb_w/730/471584752817336320/2024/7/16/749deb24fa9958c70188-1721133634615665977986.jpg', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT31yo5p0PfqJ-7_DbNHSt8ucHEl0SDrneUiXhmHE87FJH66TaYfCiY9QA&s=10'],
  ['https://www.netabooks.vn/Data/Sites/1/Product/38053/van-hoc-trung-dai-viet-nam-nhin-tu-the-loai-tieu-thuyet-truyen-ky-chu-han-09.jpg', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmteU89GcF0FlIjxGf9AZxiM8q6cH2sfrsECWAAXO2_Nv9aaXrnDTKfaU&s=10'],
  ['https://www.nxbtre.com.vn/Images/Editor/images/2(15).jpg', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAWAKgdAH0oex2epqbF3wPlgN_6zMPm9u3Zg4H_fQEo-253QLOLDbR1Sw&s=10']
];

function anh(file,title){
  let pair = REAL_IMAGES[file];
  if(!pair && file.endsWith('-trong')){
    const m = file.match(/sach(\d+)/);
    const idx = m ? parseInt(m[1], 10) : 0;
    pair = TRONG_POOL[idx % TRONG_POOL.length] || REAL_IMAGES['trong'];
  }
  if(pair){
    return `<div class="cover"><b>${title}</b><img loading="lazy" decoding="async" src="${pair[0]}" data-fb="${pair[1]}" alt="${title}" referrerpolicy="no-referrer" onerror="thuAnhKhac(this)"></div>`;
  }
  return `<div class="cover"><b>${title}</b><small>images/${file}.jpg</small><img loading="lazy" decoding="async" src="images/${file}.jpg" alt="${title}" onerror="thuAnhKhac(this)"></div>`;
}
function thuAnhKhac(img){
  if(img.dataset.fb && img.src !== img.dataset.fb){
    img.src = img.dataset.fb;
  }else if(img.src.endsWith('.jpg')){
    img.src = img.src.replace('.jpg','.png');
  }else{
    img.remove();
  }
}
const art=(p,duoi='')=>anh('sach'+p.id+duoi,p.name);

/* =========================================================
   DỮ LIỆU SÁCH (giá là giá minh họa)
========================================================= */
const PRODUCTS=[
  {id:1,name:'Dế Mèn phiêu lưu ký',author:'Tô Hoài',cat:'kids',price:65000,desc:'Chuyến phiêu lưu của chú Dế Mèn, qua đó chú học được bài học về tình bạn và cách sống.'},
  {id:2,name:'Cho tôi xin một vé đi tuổi thơ',author:'Nguyễn Nhật Ánh',cat:'kids',price:80000,desc:'Thế giới trẻ con được kể lại hóm hỉnh, dành cho cả người lớn muốn nhớ về ngày bé.'},
  {id:3,name:'Tôi thấy hoa vàng trên cỏ xanh',author:'Nguyễn Nhật Ánh',cat:'kids',price:125000,desc:'Câu chuyện về hai anh em Thiều và Tường ở một làng quê nghèo, trong trẻo và xúc động.'},
  {id:4,name:'Mắt biếc',author:'Nguyễn Nhật Ánh',cat:'modern',price:110000,desc:'Mối tình đơn phương của Ngạn dành cho Hà Lan, cô bạn có đôi mắt biếc.'},
  {id:5,name:'Số đỏ',author:'Vũ Trọng Phụng',cat:'classic',price:90000,desc:'Tiếng cười trào phúng về xã hội thành thị qua cuộc đổi đời của Xuân Tóc Đỏ.'},
  {id:6,name:'Tắt đèn',author:'Ngô Tất Tố',cat:'classic',price:70000,desc:'Số phận chị Dậu và nỗi khổ của người nông dân trong mùa sưu thuế.'},
  {id:7,name:'Chí Phèo',author:'Nam Cao',cat:'classic',price:60000,desc:'Bi kịch của một người nông dân bị đẩy vào con đường tha hóa và khát khao làm người lương thiện.'},
  {id:8,name:'Đất rừng phương Nam',author:'Đoàn Giỏi',cat:'kids',price:95000,desc:'Hành trình lưu lạc của cậu bé An giữa thiên nhiên và con người Nam Bộ.'},
  {id:9,name:'Nỗi buồn chiến tranh',author:'Bảo Ninh',cat:'modern',price:120000,desc:'Ký ức chiến tranh và tình yêu của Kiên, một người lính trở về.'},
  {id:10,name:'Nhật ký Đặng Thùy Trâm',author:'Đặng Thùy Trâm',cat:'modern',price:85000,desc:'Những trang nhật ký của một nữ bác sĩ trẻ nơi chiến trường.'},
  {id:11,name:'Truyện Kiều',author:'Nguyễn Du',cat:'classic',price:100000,desc:'Kiệt tác thơ lục bát về cuộc đời chìm nổi của Thúy Kiều.'},
  {id:12,name:'Cánh đồng bất tận',author:'Nguyễn Ngọc Tư',cat:'modern',price:90000,desc:'Những phận người trên sông nước miền Tây, buồn mà giàu tình thương.'},
  {id:13,name:'Lão Hạc',author:'Nam Cao',cat:'classic',price:55000,desc:'Câu chuyện về lão nông nghèo giàu lòng tự trọng và tình thương dành cho con trai.'},
  {id:14,name:'Gió lạnh đầu mùa',author:'Thạch Lam',cat:'classic',price:60000,desc:'Tập truyện ngắn nhẹ nhàng về tình người trong những ngày trở rét.'},
  {id:15,name:'Những ngày thơ ấu',author:'Nguyên Hồng',cat:'classic',price:65000,desc:'Hồi ký về tuổi thơ nhiều tủi cực và tình yêu dành cho mẹ.'},
  {id:16,name:'Vang bóng một thời',author:'Nguyễn Tuân',cat:'classic',price:85000,desc:'Tập truyện về những thú chơi thanh tao và nét đẹp của một thời đã qua.'},
  {id:17,name:'Quê nội',author:'Võ Quảng',cat:'kids',price:75000,desc:'Tuổi thơ của Cục và Cù Lao ở một làng quê bên sông Thu Bồn.'},
  {id:18,name:'Tuổi thơ dữ dội',author:'Phùng Quán',cat:'kids',price:160000,desc:'Câu chuyện về những thiếu niên dũng cảm trong kháng chiến.'},
  {id:19,name:'Kính vạn hoa',author:'Nguyễn Nhật Ánh',cat:'kids',price:70000,desc:'Những chuyện học trò vui nhộn của Quý ròm, Tiểu Long và nhỏ Hạnh.'},
  {id:20,name:'Góc sân và khoảng trời',author:'Trần Đăng Khoa',cat:'kids',price:50000,desc:'Tập thơ trong trẻo viết từ khi tác giả còn là một cậu bé.'},
  {id:21,name:'Cô gái đến từ hôm qua',author:'Nguyễn Nhật Ánh',cat:'modern',price:90000,desc:'Chuyện tình học trò đan xen với kỷ niệm thời thơ ấu.'},
  {id:22,name:'Mãi mãi tuổi hai mươi',author:'Nguyễn Văn Thạc',cat:'modern',price:80000,desc:'Nhật ký của một người lính trẻ với nhiều ước mơ và suy nghĩ chân thành.'},
  {id:23,name:'Mùa lá rụng trong vườn',author:'Ma Văn Kháng',cat:'modern',price:105000,desc:'Những đổi thay trong một gia đình Hà Nội trước cuộc sống mới.'},
  {id:24,name:'Thời xa vắng',author:'Lê Lựu',cat:'modern',price:115000,desc:'Cuộc đời Giang Minh Sài, người phải sống theo ý muốn của người khác.'},
  {id:25,name:'Bỉ vỏ',author:'Nguyên Hồng',cat:'classic',price:80000,desc:'Số phận của Tám Bính giữa thế giới ngầm ở thành phố cảng.'},
  {id:26,name:'Giông tố',author:'Vũ Trọng Phụng',cat:'classic',price:115000,desc:'Bức tranh xã hội đầy biến động với nhân vật Nghị Hách.'},
  {id:27,name:'Bước đường cùng',author:'Nguyễn Công Hoan',cat:'classic',price:75000,desc:'Anh Pha và cảnh người nông dân bị địa chủ chèn ép.'},
  {id:28,name:'Lều chõng',author:'Ngô Tất Tố',cat:'classic',price:95000,desc:'Chuyện học hành, thi cử của nho sĩ ngày xưa.'},
  {id:29,name:'Hà Nội băm sáu phố phường',author:'Thạch Lam',cat:'classic',price:60000,desc:'Những trang tùy bút về quà ngon và phố cũ Hà Nội.'},
  {id:30,name:'Đời thừa',author:'Nam Cao',cat:'classic',price:50000,desc:'Nỗi day dứt của một nhà văn nghèo giữa cơm áo và lý tưởng.'},
  {id:31,name:'Sống mòn',author:'Nam Cao',cat:'classic',price:90000,desc:'Cuộc sống quẩn quanh của những người trí thức nghèo.'},
  {id:32,name:'Hồn bướm mơ tiên',author:'Khái Hưng',cat:'classic',price:65000,desc:'Mối tình trong trẻo nơi cửa chùa.'},
  {id:33,name:'Đoạn tuyệt',author:'Nhất Linh',cat:'classic',price:80000,desc:'Cô Loan đấu tranh với lễ giáo cũ để được sống tự do.'},
  {id:34,name:'Lục Vân Tiên',author:'Nguyễn Đình Chiểu',cat:'classic',price:70000,desc:'Truyện thơ đề cao lòng nhân nghĩa.'},
  {id:35,name:'Đảo mộng mơ',author:'Nguyễn Nhật Ánh',cat:'kids',price:85000,desc:'Trò chơi tưởng tượng của bọn trẻ trên một đống cát.'},
  {id:36,name:'Tôi là Bêtô',author:'Nguyễn Nhật Ánh',cat:'kids',price:85000,desc:'Cuộc sống được kể qua con mắt của một chú cún.'},
  {id:37,name:'Chuyện xứ Lang Biang',author:'Nguyễn Nhật Ánh',cat:'kids',price:150000,desc:'Cuộc phiêu lưu của hai cậu bé ở xứ sở phù thủy.'},
  {id:38,name:'Lá cờ thêu sáu chữ vàng',author:'Nguyễn Huy Tưởng',cat:'kids',price:55000,desc:'Người anh hùng trẻ tuổi Trần Quốc Toản đánh giặc cứu nước.'},
  {id:39,name:'Búp sen xanh',author:'Sơn Tùng',cat:'kids',price:95000,desc:'Tiểu thuyết về thời niên thiếu của Chủ tịch Hồ Chí Minh.'},
  {id:40,name:'Cái Tết của mèo con',author:'Nguyễn Đình Thi',cat:'kids',price:45000,desc:'Chú mèo con dũng cảm đối đầu với chuột cống.'},
  {id:41,name:'Chuyện hoa chuyện quả',author:'Phạm Hổ',cat:'kids',price:60000,desc:'Những câu chuyện giải thích thú vị về các loài hoa quả.'},
  {id:42,name:'Ngồi khóc trên cây',author:'Nguyễn Nhật Ánh',cat:'modern',price:110000,desc:'Mối tình đầu trong sáng ở một làng quê.'},
  {id:43,name:'Còn chút gì để nhớ',author:'Nguyễn Nhật Ánh',cat:'modern',price:90000,desc:'Kỷ niệm của chàng sinh viên những ngày đầu vào thành phố.'},
  {id:44,name:'Bến không chồng',author:'Dương Hướng',cat:'modern',price:100000,desc:'Số phận những người phụ nữ ở làng quê sau chiến tranh.'},
  {id:45,name:'Mảnh đất lắm người nhiều ma',author:'Nguyễn Khắc Trường',cat:'modern',price:120000,desc:'Mâu thuẫn dòng họ ở một làng quê.'},
  {id:46,name:'Dấu chân người lính',author:'Nguyễn Minh Châu',cat:'modern',price:130000,desc:'Hình ảnh người lính trên chiến trường.'},
  {id:47,name:'Hòn Đất',author:'Anh Đức',cat:'modern',price:110000,desc:'Cuộc chiến đấu kiên cường của quân dân một vùng đất Nam Bộ.'},
  {id:48,name:'Rừng xà nu',author:'Nguyễn Trung Thành',cat:'modern',price:50000,desc:'Sức sống của dân làng Xô Man giữa núi rừng Tây Nguyên.'},
  {id:49,name:'Miếng ngon Hà Nội',author:'Vũ Bằng',cat:'modern',price:75000,desc:'Những món ăn Hà Nội qua nỗi nhớ của tác giả.'},
  {id:50,name:'Thương nhớ mười hai',author:'Vũ Bằng',cat:'modern',price:95000,desc:'Nỗi nhớ quê nhà qua mười hai tháng trong năm.'},
  {id:51,name:'Chinh phụ ngâm',author:'Đặng Trần Côn',cat:'classic',price:55000,desc:'Khúc ngâm về nỗi nhớ thương của người vợ có chồng ra trận.'},
  {id:52,name:'Cung oán ngâm khúc',author:'Nguyễn Gia Thiều',cat:'classic',price:90000,desc:'Khúc ngâm bằng thể song thất lục bát về nỗi oán của người cung nữ.'},
  {id:53,name:'Hoàng Lê nhất thống chí',author:'Ngô gia văn phái',cat:'classic',price:125000,desc:'Tiểu thuyết chương hồi về giai đoạn cuối thời Lê và cuộc hành quân của Quang Trung.'},
  {id:54,name:'Truyền kỳ mạn lục',author:'Nguyễn Dữ',cat:'classic',price:90000,desc:'Tập truyện văn xuôi chữ Hán nổi tiếng, kể chuyện kỳ ảo mang tinh thần nhân văn.'},
  {id:55,name:'Vũ trung tùy bút',author:'Phạm Đình Hổ',cat:'classic',price:125000,desc:'Tập tùy bút ghi lại phong tục và đời sống xã hội thời xưa.'},
  {id:56,name:'Thượng kinh ký sự',author:'Lê Hữu Trác',cat:'classic',price:85000,desc:'Ký sự về chuyến lên kinh đô chữa bệnh của danh y Hải Thượng Lãn Ông.'},
  {id:57,name:'Lĩnh Nam chích quái',author:'Dân gian',cat:'classic',price:125000,desc:'Tập truyện dân gian và huyền thoại buổi đầu dựng nước.'},
  {id:58,name:'Việt điện u linh',author:'Lý Tế Xuyên',cat:'classic',price:85000,desc:'Sách ghi chép về các vị thần được thờ phụng trong tín ngưỡng người Việt.'},
  {id:59,name:'Đại Việt sử ký toàn thư',author:'Ngô Sĩ Liên',cat:'classic',price:120000,desc:'Bộ sử lớn của nước ta, ghi chép lịch sử từ thời dựng nước.'},
  {id:60,name:'Quốc âm thi tập',author:'Nguyễn Trãi',cat:'classic',price:80000,desc:'Tập thơ chữ Nôm của Nguyễn Trãi, giàu tình yêu thiên nhiên và đất nước.'},
  {id:61,name:'Hoa tiên',author:'Nguyễn Huy Tự',cat:'classic',price:120000,desc:'Truyện thơ Nôm về chuyện tình của Lương Sinh và Dao Tiên.'},
  {id:62,name:'Sơ kính tân trang',author:'Phạm Thái',cat:'classic',price:80000,desc:'Truyện thơ Nôm về mối tình giữa Phạm Kim và Trương Quỳnh Như.'},
  {id:63,name:'Bích Câu kỳ ngộ',author:'Khuyết danh',cat:'classic',price:115000,desc:'Truyện thơ Nôm về cuộc gặp gỡ kỳ lạ giữa chàng Tú Uyên và nàng tiên.'},
  {id:64,name:'Nhị độ mai',author:'Khuyết danh',cat:'classic',price:80000,desc:'Truyện thơ Nôm nổi tiếng về tình yêu và lòng trung nghĩa.'},
  {id:65,name:'Quan Âm Thị Kính',author:'Khuyết danh',cat:'classic',price:115000,desc:'Truyện thơ Nôm về nỗi oan khuất của nàng Thị Kính.'},
  {id:66,name:'Lục súc tranh công',author:'Khuyết danh',cat:'classic',price:75000,desc:'Truyện thơ Nôm vui nhộn về sáu con vật tranh nhau kể công.'},
  {id:67,name:'Tang thương ngẫu lục',author:'Phạm Đình Hổ',cat:'classic',price:115000,desc:'Tập ghi chép những chuyện lạ và chuyện đời xưa.'},
  {id:68,name:'Phủ biên tạp lục',author:'Lê Quý Đôn',cat:'classic',price:75000,desc:'Sách ghi chép về vùng đất phía Nam thời chúa Nguyễn.'},
  {id:69,name:'Kiến văn tiểu lục',author:'Lê Quý Đôn',cat:'classic',price:110000,desc:'Tập ghi chép điển chương, nhân vật và phong tục các đời.'},
  {id:70,name:'Gia Định thành thông chí',author:'Trịnh Hoài Đức',cat:'classic',price:70000,desc:'Bộ địa chí ghi lại núi sông, phong tục vùng Gia Định xưa.'},
  {id:71,name:'Thơ Hồ Xuân Hương',author:'Hồ Xuân Hương',cat:'classic',price:110000,desc:'Những bài thơ Nôm sắc sảo, tinh nghịch của nữ sĩ Hồ Xuân Hương.'},
  {id:72,name:'Thơ Bà Huyện Thanh Quan',author:'Bà Huyện Thanh Quan',cat:'classic',price:70000,desc:'Thơ Nôm Đường luật trang nhã, đượm nỗi hoài cổ.'},
  {id:73,name:'Thơ Nguyễn Khuyến',author:'Nguyễn Khuyến',cat:'classic',price:105000,desc:'Thơ của nhà thơ làng cảnh Việt Nam với giọng điệu thâm trầm và trào phúng.'},
  {id:74,name:'Thơ Trần Tế Xương',author:'Trần Tế Xương',cat:'classic',price:70000,desc:'Những bài thơ trào phúng sắc bén của Tú Xương về xã hội đương thời.'},
  {id:75,name:'Dương Từ - Hà Mậu',author:'Nguyễn Đình Chiểu',cat:'classic',price:105000,desc:'Truyện thơ Nôm của Nguyễn Đình Chiểu mang nhiều ý nghĩa đạo lý.'},
  {id:76,name:'Ngư Tiều y thuật vấn đáp',author:'Nguyễn Đình Chiểu',cat:'classic',price:65000,desc:'Truyện thơ Nôm dài của Nguyễn Đình Chiểu, nói về y đạo và đạo lý làm người.'},
  {id:77,name:'Tố Tâm',author:'Hoàng Ngọc Phách',cat:'classic',price:105000,desc:'Cuốn tiểu thuyết lãng mạn đầu tiên gây tiếng vang lớn trong văn học hiện đại.'},
  {id:78,name:'Nửa chừng xuân',author:'Khái Hưng',cat:'classic',price:65000,desc:'Chuyện tình của Mai và Lộc giữa những ràng buộc của lễ giáo gia đình.'},
  {id:79,name:'Gia đình',author:'Khái Hưng',cat:'classic',price:100000,desc:'Tiểu thuyết của Tự Lực văn đoàn về những mâu thuẫn trong một gia đình.'},
  {id:80,name:'Bướm trắng',author:'Nhất Linh',cat:'classic',price:60000,desc:'Tiểu thuyết tâm lý của Nhất Linh về tình yêu và những day dứt trong lòng.'},
  {id:81,name:'Đôi bạn',author:'Nhất Linh',cat:'classic',price:100000,desc:'Tiểu thuyết của Nhất Linh về tình bạn và lý tưởng của tuổi trẻ.'},
  {id:82,name:'Nắng trong vườn',author:'Thạch Lam',cat:'classic',price:60000,desc:'Tiểu thuyết ngắn của Thạch Lam, nhẹ nhàng và đầy tình người.'},
  {id:83,name:'Hai đứa trẻ',author:'Thạch Lam',cat:'classic',price:95000,desc:'Truyện ngắn nổi tiếng về hai đứa trẻ ở phố huyện nghèo chờ chuyến tàu đêm.'},
  {id:84,name:'Mười điều tâm niệm',author:'Hoàng Đạo',cat:'classic',price:60000,desc:'Cuốn sách của Tự Lực văn đoàn bàn về cách sống của thanh niên.'},
  {id:85,name:'Kép Tư Bền',author:'Nguyễn Công Hoan',cat:'classic',price:95000,desc:'Truyện ngắn trào phúng nổi tiếng của Nguyễn Công Hoan.'},
  {id:86,name:'Ngựa người và người ngựa',author:'Nguyễn Công Hoan',cat:'classic',price:55000,desc:'Truyện ngắn trào phúng phê phán sự bất công của xã hội cũ.'},
  {id:87,name:'Vỡ đê',author:'Vũ Trọng Phụng',cat:'classic',price:95000,desc:'Phóng sự tiểu thuyết về trận vỡ đê và nỗi khổ của người nông dân.'},
  {id:88,name:'Làm đĩ',author:'Vũ Trọng Phụng',cat:'classic',price:55000,desc:'Tác phẩm của Vũ Trọng Phụng về số phận người phụ nữ trong xã hội cũ.'},
  {id:89,name:'Kỹ nghệ lấy Tây',author:'Vũ Trọng Phụng',cat:'classic',price:90000,desc:'Phóng sự trào phúng của Vũ Trọng Phụng về xã hội thành thị.'},
  {id:90,name:'Cơm thầy cơm cô',author:'Vũ Trọng Phụng',cat:'classic',price:130000,desc:'Phóng sự về cuộc sống của những người ở đợ ở Hà Nội xưa.'},
  {id:91,name:'Việc làng',author:'Ngô Tất Tố',cat:'classic',price:90000,desc:'Phóng sự nổi tiếng về những hủ tục và nạn cường hào ở nông thôn.'},
  {id:92,name:'Khối tình con',author:'Tản Đà',cat:'classic',price:125000,desc:'Tác phẩm của Tản Đà, người được xem là gạch nối giữa thơ cũ và thơ mới.'},
  {id:93,name:'Giấc mộng con',author:'Tản Đà',cat:'classic',price:85000,desc:'Tập du ký lạ của Tản Đà với những chuyến đi trong mộng.'},
  {id:94,name:'Việt Nam vong quốc sử',author:'Phan Bội Châu',cat:'classic',price:125000,desc:'Cuốn sách của Phan Bội Châu viết về nỗi đau mất nước.'},
  {id:95,name:'Ngục trung thư',author:'Phan Bội Châu',cat:'classic',price:85000,desc:'Tác phẩm Phan Bội Châu viết trong thời gian bị giam giữ.'},
  {id:96,name:'Nhật ký trong tù',author:'Hồ Chí Minh',cat:'classic',price:120000,desc:'Tập thơ chữ Hán của Chủ tịch Hồ Chí Minh viết trong thời gian bị giam.'},
  {id:97,name:'Bản án chế độ thực dân Pháp',author:'Hồ Chí Minh',cat:'classic',price:85000,desc:'Tác phẩm chính luận lên án chế độ thực dân.'},
  {id:98,name:'Ngọn cỏ gió đùa',author:'Hồ Biểu Chánh',cat:'classic',price:120000,desc:'Tiểu thuyết Nam Bộ nổi tiếng của Hồ Biểu Chánh.'},
  {id:99,name:'Cha con nghĩa nặng',author:'Hồ Biểu Chánh',cat:'classic',price:80000,desc:'Câu chuyện về tình nghĩa cha con của Hồ Biểu Chánh.'},
  {id:100,name:'Khóc thầm',author:'Hồ Biểu Chánh',cat:'classic',price:120000,desc:'Tiểu thuyết Nam Bộ đầu thế kỷ XX của Hồ Biểu Chánh.'},
  {id:101,name:'Con nhà nghèo',author:'Hồ Biểu Chánh',cat:'classic',price:80000,desc:'Tiểu thuyết đề cao đạo lý và lòng nhân hậu của Hồ Biểu Chánh.'},
  {id:102,name:'Đôi mắt',author:'Nam Cao',cat:'classic',price:115000,desc:'Truyện ngắn nổi tiếng của Nam Cao bàn về trách nhiệm của người cầm bút.'},
  {id:103,name:'Nhật ký ở rừng',author:'Nam Cao',cat:'classic',price:75000,desc:'Những trang nhật ký của Nam Cao trong những ngày đi kháng chiến.'},
  {id:104,name:'Cửa biển',author:'Nguyên Hồng',cat:'classic',price:115000,desc:'Tiểu thuyết của Nguyên Hồng viết về thành phố cảng và những con người lao động.'},
  {id:105,name:'Chùa Đàn',author:'Nguyễn Tuân',cat:'classic',price:75000,desc:'Truyện ngắn của Nguyễn Tuân với văn phong độc đáo.'},
  {id:106,name:'Sông Đà',author:'Nguyễn Tuân',cat:'classic',price:110000,desc:'Tập tùy bút của Nguyễn Tuân về thiên nhiên và con người miền Tây Bắc.'},
  {id:107,name:'Phở',author:'Nguyễn Tuân',cat:'classic',price:75000,desc:'Bài tùy bút trứ danh của Nguyễn Tuân về món ăn của Hà Nội.'},
  {id:108,name:'O chuột',author:'Tô Hoài',cat:'classic',price:110000,desc:'Tập truyện ngắn của Tô Hoài về cuộc sống làng quê trước năm 1945.'},
  {id:109,name:'Truyện Tây Bắc',author:'Tô Hoài',cat:'classic',price:70000,desc:'Tập truyện của Tô Hoài viết về vùng núi Tây Bắc, trong đó có Vợ chồng A Phủ.'},
  {id:110,name:'Miền Tây',author:'Tô Hoài',cat:'classic',price:110000,desc:'Tiểu thuyết của Tô Hoài viết về miền núi Tây Bắc.'},
  {id:111,name:'Cỏ dại',author:'Tô Hoài',cat:'classic',price:70000,desc:'Tập hồi ký tuổi thơ của Tô Hoài.'},
  {id:112,name:'Cát bụi chân ai',author:'Tô Hoài',cat:'classic',price:105000,desc:'Tập hồi ký của Tô Hoài về những người bạn văn.'},
  {id:113,name:'Chuyện cũ Hà Nội',author:'Tô Hoài',cat:'classic',price:65000,desc:'Tập hợp những chuyện về Hà Nội xưa của Tô Hoài.'},
  {id:114,name:'Vợ nhặt',author:'Kim Lân',cat:'classic',price:105000,desc:'Truyện ngắn về nạn đói năm 1945 và niềm hy vọng của con người.'},
  {id:115,name:'Làng',author:'Kim Lân',cat:'classic',price:65000,desc:'Truyện ngắn về lão Hai và tình yêu làng, yêu nước.'},
  {id:116,name:'Sống mãi với thủ đô',author:'Nguyễn Huy Tưởng',cat:'classic',price:100000,desc:'Tiểu thuyết viết về những ngày đầu toàn quốc kháng chiến ở Hà Nội.'},
  {id:117,name:'Vũ Như Tô',author:'Nguyễn Huy Tưởng',cat:'classic',price:65000,desc:'Vở kịch lịch sử về người kiến trúc sư xây Cửu Trùng Đài.'},
  {id:118,name:'An Dương Vương xây thành ốc, chế nỏ thần',author:'Nguyễn Huy Tưởng',cat:'classic',price:100000,desc:'Truyện lịch sử về sự tích thành Cổ Loa và nỏ thần.'},
  {id:119,name:'Bồ câu không đưa thư',author:'Nguyễn Nhật Ánh',cat:'kids',price:50000,desc:'Câu chuyện nhẹ nhàng, dí dỏm dành cho bạn đọc nhỏ tuổi.'},
  {id:120,name:'Bàn có năm chỗ ngồi',author:'Nguyễn Nhật Ánh',cat:'kids',price:90000,desc:'Chuyện học trò vui nhộn của một nhóm bạn cùng bàn.'},
  {id:121,name:'Ra bờ suối ngắm hoa kèn hồng',author:'Nguyễn Nhật Ánh',cat:'kids',price:50000,desc:'Những ký ức tuổi thơ trong trẻo giữa miền quê.'},
  {id:122,name:'Chú bé rắc rối',author:'Nguyễn Nhật Ánh',cat:'kids',price:85000,desc:'Những rắc rối thú vị của một cậu bé ở tuổi tinh nghịch.'},
  {id:123,name:'Phòng trọ ba người',author:'Nguyễn Nhật Ánh',cat:'kids',price:45000,desc:'Cuộc sống sinh viên vui buồn trong căn phòng trọ nhỏ.'},
  {id:124,name:'Thằng quỷ nhỏ',author:'Nguyễn Nhật Ánh',cat:'kids',price:85000,desc:'Những trò nghịch ngợm của cậu bé Quỷ nhỏ cùng bạn bè.'},
  {id:125,name:'Những chàng trai xấu tính',author:'Nguyễn Nhật Ánh',cat:'kids',price:45000,desc:'Chuyện học trò tinh nghịch được kể bằng giọng văn dí dỏm.'},
  {id:126,name:'Trại hoa vàng',author:'Nguyễn Nhật Ánh',cat:'kids',price:80000,desc:'Chuyện của những người trẻ gắn bó với một trại hoa.'},
  {id:127,name:'Út Quyên và tôi',author:'Nguyễn Nhật Ánh',cat:'kids',price:45000,desc:'Câu chuyện nhẹ nhàng về tuổi thơ và tình bạn.'},
  {id:128,name:'Ngôi trường mọi khi',author:'Nguyễn Nhật Ánh',cat:'kids',price:80000,desc:'Những kỷ niệm đẹp về ngôi trường và thầy cô.'},
  {id:129,name:'Bảy bước tới mùa hè',author:'Nguyễn Nhật Ánh',cat:'kids',price:115000,desc:'Mùa hè của những đứa trẻ với nhiều kỷ niệm khó quên.'},
  {id:130,name:'Cây chuối non đi giày xanh',author:'Nguyễn Nhật Ánh',cat:'kids',price:80000,desc:'Cuốn sách thiếu nhi giản dị về tuổi thơ ở làng quê.'},
  {id:131,name:'Có hai con mèo ngồi bên cửa sổ',author:'Nguyễn Nhật Ánh',cat:'kids',price:115000,desc:'Câu chuyện đầy cảm xúc về tình bạn và tình yêu thương.'},
  {id:132,name:'Làm bạn với bầu trời',author:'Nguyễn Nhật Ánh',cat:'kids',price:75000,desc:'Tập truyện nhẹ nhàng của Nguyễn Nhật Ánh dành cho bạn trẻ.'},
  {id:133,name:'Mùa hè không tên',author:'Nguyễn Nhật Ánh',cat:'kids',price:115000,desc:'Một mùa hè đáng nhớ của tuổi học trò.'},
  {id:134,name:'Hoa hồng xứ khác',author:'Nguyễn Nhật Ánh',cat:'kids',price:75000,desc:'Cuốn truyện của Nguyễn Nhật Ánh với nhiều bất ngờ.'},
  {id:135,name:'Thiên thần nhỏ của tôi',author:'Nguyễn Nhật Ánh',cat:'kids',price:110000,desc:'Câu chuyện ấm áp về tình cảm gia đình và bạn bè.'},
  {id:136,name:'Những cô em gái',author:'Nguyễn Nhật Ánh',cat:'kids',price:70000,desc:'Những câu chuyện ngộ nghĩnh về các cô em gái trong nhà.'},
  {id:137,name:'Quán gò đi lên',author:'Nguyễn Nhật Ánh',cat:'kids',price:110000,desc:'Câu chuyện nhẹ nhàng, giàu cảm xúc của Nguyễn Nhật Ánh.'},
  {id:138,name:'Đi qua hoa cúc',author:'Nguyễn Nhật Ánh',cat:'kids',price:70000,desc:'Truyện của Nguyễn Nhật Ánh về tuổi trẻ và những rung động đầu đời.'},
  {id:139,name:'Võ sĩ bọ ngựa',author:'Tô Hoài',cat:'kids',price:105000,desc:'Truyện thiếu nhi của Tô Hoài về loài côn trùng quen thuộc.'},
  {id:140,name:'Đảo hoang',author:'Tô Hoài',cat:'kids',price:70000,desc:'Truyện phiêu lưu của Tô Hoài dành cho thiếu nhi.'},
  {id:141,name:'Tảng sáng',author:'Võ Quảng',cat:'kids',price:105000,desc:'Tác phẩm của Võ Quảng viết cho thiếu nhi.'},
  {id:142,name:'Anh Đom Đóm',author:'Võ Quảng',cat:'kids',price:65000,desc:'Truyện thơ thiếu nhi dễ thương của Võ Quảng.'},
  {id:143,name:'Những chiếc áo xanh',author:'Võ Quảng',cat:'kids',price:105000,desc:'Truyện của Võ Quảng dành cho thiếu nhi.'},
  {id:144,name:'Vượt Côn Đảo',author:'Phùng Quán',cat:'kids',price:65000,desc:'Tiểu thuyết dành cho thiếu niên của Phùng Quán.'},
  {id:145,name:'Cuộc truy tìm kho vũ khí',author:'Đoàn Giỏi',cat:'kids',price:100000,desc:'Truyện phiêu lưu của Đoàn Giỏi dành cho thiếu nhi.'},
  {id:146,name:'Chiếc lược ngà',author:'Nguyễn Quang Sáng',cat:'kids',price:60000,desc:'Truyện ngắn cảm động về tình cha con trong chiến tranh.'},
  {id:147,name:'Chuyện cổ tích về loài người',author:'Xuân Quỳnh',cat:'kids',price:100000,desc:'Bài thơ nổi tiếng của Xuân Quỳnh viết cho trẻ em.'},
  {id:148,name:'Bầu trời trong quả trứng',author:'Xuân Quỳnh',cat:'kids',price:60000,desc:'Tập thơ của Xuân Quỳnh viết cho thiếu nhi.'},
  {id:149,name:'Từ góc sân nhà em',author:'Trần Đăng Khoa',cat:'kids',price:95000,desc:'Tập thơ viết cho thiếu nhi của Trần Đăng Khoa.'},
  {id:150,name:'Tí Quậy',author:'Đào Hải',cat:'kids',price:60000,desc:'Bộ truyện tranh thiếu nhi nổi tiếng về cậu bé nghịch ngợm.'},
  {id:151,name:'Thần đồng đất Việt',author:'Lê Linh',cat:'kids',price:95000,desc:'Bộ truyện tranh thiếu nhi quen thuộc của Việt Nam.'},
  {id:152,name:'Thạch Sanh',author:'Truyện dân gian',cat:'kids',price:55000,desc:'Truyện cổ tích về chàng Thạch Sanh dũng cảm, thật thà.'},
  {id:153,name:'Tấm Cám',author:'Truyện dân gian',cat:'kids',price:95000,desc:'Truyện cổ tích nổi tiếng về cô Tấm hiền lành và mẹ con Cám.'},
  {id:154,name:'Sự tích bánh chưng bánh dày',author:'Truyện dân gian',cat:'kids',price:55000,desc:'Truyện dân gian về nguồn gốc hai loại bánh ngày Tết.'},
  {id:155,name:'Sơn Tinh Thủy Tinh',author:'Truyện dân gian',cat:'kids',price:90000,desc:'Truyền thuyết về cuộc chiến giữa hai vị thần núi và nước.'},
  {id:156,name:'Cây tre trăm đốt',author:'Truyện dân gian',cat:'kids',price:50000,desc:'Truyện cổ tích về anh nông dân hiền lành và ông Bụt.'},
  {id:157,name:'Sự tích trầu cau',author:'Truyện dân gian',cat:'kids',price:90000,desc:'Truyện cổ tích về tình nghĩa anh em và đôi vợ chồng.'},
  {id:158,name:'Thánh Gióng',author:'Truyện dân gian',cat:'kids',price:50000,desc:'Truyền thuyết về cậu bé làng Gióng đánh giặc cứu nước.'},
  {id:159,name:'Sự tích Hồ Gươm',author:'Truyện dân gian',cat:'kids',price:85000,desc:'Truyền thuyết về thanh gươm thần của Lê Lợi.'},
  {id:160,name:'Cóc kiện Trời',author:'Truyện dân gian',cat:'kids',price:50000,desc:'Truyện dân gian về chú Cóc và những người bạn.'},
  {id:161,name:'Chử Đồng Tử',author:'Truyện dân gian',cat:'kids',price:85000,desc:'Truyền thuyết về mối duyên của Chử Đồng Tử và công chúa Tiên Dung.'},
  {id:162,name:'Mai An Tiêm',author:'Truyện dân gian',cat:'kids',price:45000,desc:'Truyện về chàng Mai An Tiêm và quả dưa hấu.'},
  {id:163,name:'Sọ Dừa',author:'Truyện dân gian',cat:'kids',price:85000,desc:'Truyện cổ tích về chàng Sọ Dừa có hình dạng kỳ lạ.'},
  {id:164,name:'Ăn khế trả vàng',author:'Truyện dân gian',cat:'kids',price:45000,desc:'Truyện cổ tích về hai anh em và cây khế.'},
  {id:165,name:'Truyện Trạng Quỳnh',author:'Truyện dân gian',cat:'kids',price:80000,desc:'Những mẩu chuyện hóm hỉnh về Trạng Quỳnh.'},
  {id:166,name:'Truyện cười dân gian Việt Nam',author:'Truyện dân gian',cat:'kids',price:120000,desc:'Tuyển tập truyện cười quen thuộc của người Việt.'},
  {id:167,name:'Truyện ngụ ngôn Việt Nam',author:'Truyện dân gian',cat:'kids',price:80000,desc:'Những câu chuyện ngắn chứa bài học cuộc sống.'},
  {id:168,name:'Đồng dao Việt Nam',author:'Truyện dân gian',cat:'kids',price:115000,desc:'Những bài đồng dao quen thuộc với trẻ em Việt Nam.'},
  {id:169,name:'Ca dao tục ngữ Việt Nam',author:'Truyện dân gian',cat:'kids',price:75000,desc:'Tuyển chọn ca dao, tục ngữ và những lời ru của ông cha.'},
  {id:170,name:'Câu đố Việt Nam',author:'Truyện dân gian',cat:'kids',price:115000,desc:'Những câu đố dân gian giúp trẻ em thêm vui và thông minh.'},
  {id:171,name:'Kho tàng truyện cổ tích Việt Nam',author:'Nguyễn Đổng Chi',cat:'kids',price:75000,desc:'Bộ sưu tầm truyện cổ tích đồ sộ của người Việt.'},
  {id:172,name:'Hạ đỏ',author:'Nguyễn Nhật Ánh',cat:'modern',price:90000,desc:'Câu chuyện tuổi học trò với những rung động đầu đời.'},
  {id:173,name:'Ngày xưa có một chuyện tình',author:'Nguyễn Nhật Ánh',cat:'modern',price:125000,desc:'Chuyện tình trải dài nhiều năm giữa hai con người ở làng quê.'},
  {id:174,name:'Trước vòng chung kết',author:'Nguyễn Nhật Ánh',cat:'modern',price:85000,desc:'Câu chuyện về tuổi trẻ và những giấc mơ trước ngày thi đấu quan trọng.'},
  {id:175,name:'Chuyện cổ tích dành cho người lớn',author:'Nguyễn Nhật Ánh',cat:'modern',price:120000,desc:'Những câu chuyện cổ tích được kể lại cho người lớn.'},
  {id:176,name:'Tướng về hưu',author:'Nguyễn Huy Thiệp',cat:'modern',price:75000,desc:'Truyện ngắn nổi tiếng về sự thay đổi trong đời sống sau chiến tranh.'},
  {id:177,name:'Không có vua',author:'Nguyễn Huy Thiệp',cat:'modern',price:115000,desc:'Truyện ngắn của Nguyễn Huy Thiệp về một gia đình thời đổi mới.'},
  {id:178,name:'Muối của rừng',author:'Nguyễn Huy Thiệp',cat:'modern',price:70000,desc:'Truyện ngắn về người đi rừng, thiên nhiên và lòng người.'},
  {id:179,name:'Những ngọn gió Hua Tát',author:'Nguyễn Huy Thiệp',cat:'modern',price:105000,desc:'Tập truyện ngắn của Nguyễn Huy Thiệp.'},
  {id:180,name:'Chiếc thuyền ngoài xa',author:'Nguyễn Minh Châu',cat:'modern',price:145000,desc:'Truyện ngắn nổi tiếng về cuộc sống và những nghịch lý của nghệ thuật.'},
  {id:181,name:'Mảnh trăng cuối rừng',author:'Nguyễn Minh Châu',cat:'modern',price:100000,desc:'Truyện ngắn của Nguyễn Minh Châu về tình yêu thời chiến.'},
  {id:182,name:'Mùa lạc',author:'Nguyễn Khải',cat:'modern',price:135000,desc:'Tác phẩm của Nguyễn Khải viết về cuộc sống người dân ở nông trường.'},
  {id:183,name:'Gặp gỡ cuối năm',author:'Nguyễn Khải',cat:'modern',price:90000,desc:'Tiểu thuyết của Nguyễn Khải về cuộc sống thời hậu chiến.'},
  {id:184,name:'Một người Hà Nội',author:'Nguyễn Khải',cat:'modern',price:130000,desc:'Truyện ngắn nổi tiếng về nếp sống của người Hà Nội.'},
  {id:185,name:'Hậu thiên đường',author:'Nguyễn Thị Thu Huệ',cat:'modern',price:85000,desc:'Truyện ngắn của Nguyễn Thị Thu Huệ.'},
  {id:186,name:'Gia đình bé mọn',author:'Dạ Ngân',cat:'modern',price:120000,desc:'Tiểu thuyết về cuộc sống gia đình của một cặp vợ chồng nhà văn.'},
  {id:187,name:'Những ngôi sao xa xôi',author:'Lê Minh Khuê',cat:'modern',price:80000,desc:'Truyện ngắn về ba cô gái thanh niên xung phong trên cao điểm.'},
  {id:188,name:'Đám cưới không có giấy giá thú',author:'Ma Văn Kháng',cat:'modern',price:115000,desc:'Tiểu thuyết về những thay đổi của cuộc sống hôn nhân và gia đình.'},
  {id:189,name:'Bên kia bờ ảo vọng',author:'Dương Thu Hương',cat:'modern',price:70000,desc:'Tiểu thuyết của Dương Thu Hương.'},
  {id:190,name:'Những thiên đường mù',author:'Dương Thu Hương',cat:'modern',price:110000,desc:'Tiểu thuyết của Dương Thu Hương viết về những số phận người Việt xa xứ.'},
  {id:191,name:'Ngọn đèn không tắt',author:'Nguyễn Ngọc Tư',cat:'modern',price:145000,desc:'Tập truyện ngắn của Nguyễn Ngọc Tư.'},
  {id:192,name:'Nước như nước mắt',author:'Nguyễn Ngọc Tư',cat:'modern',price:100000,desc:'Tập truyện của Nguyễn Ngọc Tư.'},
  {id:193,name:'Biển người mênh mông',author:'Nguyễn Ngọc Tư',cat:'modern',price:140000,desc:'Truyện ngắn của Nguyễn Ngọc Tư về những người cô đơn.'},
  {id:194,name:'Đong tấm lòng',author:'Nguyễn Ngọc Tư',cat:'modern',price:95000,desc:'Tập tản văn của Nguyễn Ngọc Tư.'},
  {id:195,name:'Sự mất ngủ của lửa',author:'Nguyễn Quang Thiều',cat:'modern',price:130000,desc:'Tập thơ của Nguyễn Quang Thiều.'},
  {id:196,name:'Thiên sứ',author:'Phạm Thị Hoài',cat:'modern',price:85000,desc:'Tiểu thuyết của Phạm Thị Hoài.'},
  {id:197,name:'Đò dọc',author:'Bình Nguyên Lộc',cat:'modern',price:125000,desc:'Truyện của Bình Nguyên Lộc về cuộc sống miền sông nước.'},
  {id:198,name:'Hương rừng Cà Mau',author:'Sơn Nam',cat:'modern',price:80000,desc:'Tập truyện ngắn nổi tiếng của Sơn Nam về vùng đất Cà Mau.'},
  {id:199,name:'Đứa con của đất',author:'Anh Đức',cat:'modern',price:115000,desc:'Tác phẩm của Anh Đức viết về con người Nam Bộ.'},
  {id:200,name:'Đất nước đứng lên',author:'Nguyễn Trung Thành',cat:'modern',price:75000,desc:'Tiểu thuyết về anh hùng Núp và người Ba Na thời chống Pháp.'},
  {id:201,name:'Những đứa con trong gia đình',author:'Nguyễn Thi',cat:'modern',price:110000,desc:'Truyện ngắn về những người con trong một gia đình thời kháng chiến.'},
  {id:202,name:'Ăn mày dĩ vãng',author:'Chu Lai',cat:'modern',price:145000,desc:'Tiểu thuyết của Chu Lai về người lính sau chiến tranh.'},
  {id:203,name:'Cao điểm cuối cùng',author:'Hữu Mai',cat:'modern',price:105000,desc:'Tiểu thuyết của Hữu Mai về chiến dịch Điện Biên Phủ.'},
  {id:204,name:'Hồ Quý Ly',author:'Nguyễn Xuân Khánh',cat:'modern',price:140000,desc:'Tiểu thuyết lịch sử về nhân vật Hồ Quý Ly.'},
  {id:205,name:'Mẫu Thượng Ngàn',author:'Nguyễn Xuân Khánh',cat:'modern',price:95000,desc:'Tiểu thuyết của Nguyễn Xuân Khánh về làng quê và tín ngưỡng dân gian.'},
  {id:206,name:'Cơ hội của Chúa',author:'Nguyễn Việt Hà',cat:'modern',price:135000,desc:'Tiểu thuyết của Nguyễn Việt Hà.'},
  {id:207,name:'Bước qua lời nguyền',author:'Tạ Duy Anh',cat:'modern',price:90000,desc:'Tiểu thuyết của Tạ Duy Anh.'},
  {id:208,name:'Thiên thần sám hối',author:'Tạ Duy Anh',cat:'modern',price:125000,desc:'Tiểu thuyết của Tạ Duy Anh.'},
  {id:209,name:'Cõi người rung chuông tận thế',author:'Hồ Anh Thái',cat:'modern',price:80000,desc:'Tiểu thuyết của Hồ Anh Thái.'},
  {id:210,name:'Đức Phật, nàng Savitri và tôi',author:'Hồ Anh Thái',cat:'modern',price:120000,desc:'Tiểu thuyết của Hồ Anh Thái.'},
  {id:211,name:'Chinatown',author:'Thuận',cat:'modern',price:75000,desc:'Tiểu thuyết của nhà văn Thuận.'},
  {id:212,name:'Cai',author:'Vũ Bằng',cat:'modern',price:110000,desc:'Tác phẩm hồi ký của Vũ Bằng.'},
  {id:213,name:'Bốn mươi năm nói láo',author:'Vũ Bằng',cat:'modern',price:70000,desc:'Hồi ký của Vũ Bằng.'},
  {id:214,name:'Món lạ miền Nam',author:'Vũ Bằng',cat:'modern',price:105000,desc:'Những món ăn đặc sắc miền Nam qua ngòi bút Vũ Bằng.'},
  {id:215,name:'Từ ấy',author:'Tố Hữu',cat:'modern',price:140000,desc:'Tập thơ đầu tay của Tố Hữu, ghi lại hành trình đến với lý tưởng cách mạng.'},
  {id:216,name:'Việt Bắc',author:'Tố Hữu',cat:'modern',price:100000,desc:'Tập thơ nổi tiếng của Tố Hữu viết về những năm kháng chiến.'},
  {id:217,name:'Thơ thơ',author:'Xuân Diệu',cat:'modern',price:135000,desc:'Tập thơ đầu tay của Xuân Diệu, tiêu biểu cho phong trào Thơ mới.'},
  {id:218,name:'Gửi hương cho gió',author:'Xuân Diệu',cat:'modern',price:90000,desc:'Tập thơ Thơ mới của Xuân Diệu.'},
  {id:219,name:'Lửa thiêng',author:'Huy Cận',cat:'modern',price:130000,desc:'Tập thơ Thơ mới nổi tiếng của Huy Cận.'},
  {id:220,name:'Trời mỗi ngày lại sáng',author:'Huy Cận',cat:'modern',price:85000,desc:'Tập thơ của Huy Cận.'},
  {id:221,name:'Lỡ bước sang ngang',author:'Nguyễn Bính',cat:'modern',price:120000,desc:'Tập thơ của Nguyễn Bính viết về tình quê và tình yêu.'},
  {id:222,name:'Hương cố nhân',author:'Nguyễn Bính',cat:'modern',price:75000,desc:'Tập thơ của Nguyễn Bính.'},
  {id:223,name:'Điêu tàn',author:'Chế Lan Viên',cat:'modern',price:115000,desc:'Tập thơ đầu tay của Chế Lan Viên.'},
  {id:224,name:'Ánh sáng và phù sa',author:'Chế Lan Viên',cat:'modern',price:70000,desc:'Tập thơ của Chế Lan Viên.'},
  {id:225,name:'Thơ điên',author:'Hàn Mặc Tử',cat:'modern',price:105000,desc:'Tập thơ của Hàn Mặc Tử.'},
  {id:226,name:'Gái quê',author:'Hàn Mặc Tử',cat:'modern',price:145000,desc:'Tập thơ đầu tay của Hàn Mặc Tử.'},
  {id:227,name:'Thi nhân Việt Nam',author:'Hoài Thanh, Hoài Chân',cat:'modern',price:100000,desc:'Công trình tuyển chọn và bình luận về các nhà thơ của phong trào Thơ mới.'},
  {id:228,name:'Màu tím hoa sim',author:'Hữu Loan',cat:'modern',price:135000,desc:'Bài thơ nổi tiếng của Hữu Loan về tình yêu trong chiến tranh.'},
  {id:229,name:'Mây đầu ô',author:'Quang Dũng',cat:'modern',price:95000,desc:'Tập thơ của Quang Dũng.'},
  {id:230,name:'Bên kia sông Đuống',author:'Hoàng Cầm',cat:'modern',price:130000,desc:'Bài thơ nổi tiếng của Hoàng Cầm về quê hương Kinh Bắc.'},
  {id:231,name:'Lá diêu bông',author:'Hoàng Cầm',cat:'modern',price:85000,desc:'Bài thơ nổi tiếng của Hoàng Cầm.'},
  {id:232,name:'Vầng trăng quầng lửa',author:'Phạm Tiến Duật',cat:'modern',price:125000,desc:'Tập thơ nổi tiếng của Phạm Tiến Duật viết về người lính lái xe.'},
  {id:233,name:'Nghẹn ngào',author:'Tế Hanh',cat:'modern',price:80000,desc:'Tập thơ của Tế Hanh.'},
  {id:234,name:'Hoa niên',author:'Tế Hanh',cat:'modern',price:115000,desc:'Tập thơ của Tế Hanh.'},
  {id:235,name:'Cát trắng',author:'Nguyễn Duy',cat:'modern',price:70000,desc:'Tập thơ của Nguyễn Duy.'},
  {id:236,name:'Ánh trăng',author:'Nguyễn Duy',cat:'modern',price:110000,desc:'Bài thơ nổi tiếng của Nguyễn Duy về nghĩa tình và sự thủy chung.'},
  {id:237,name:'Tự hát',author:'Xuân Quỳnh',cat:'modern',price:145000,desc:'Tập thơ nổi tiếng của Xuân Quỳnh, viết về tình yêu và cuộc sống.'},
  {id:238,name:'Lời ru trên mặt đất',author:'Xuân Quỳnh',cat:'modern',price:100000,desc:'Tập thơ của Xuân Quỳnh.'},
  {id:239,name:'Hương cây - Bếp lửa',author:'Lưu Quang Vũ, Bằng Việt',cat:'modern',price:140000,desc:'Tập thơ chung của hai nhà thơ trẻ một thời.'},
  {id:240,name:'Mây trắng của đời tôi',author:'Lưu Quang Vũ',cat:'modern',price:95000,desc:'Tập thơ của Lưu Quang Vũ.'},
  {id:241,name:'Hồn Trương Ba, da hàng thịt',author:'Lưu Quang Vũ',cat:'modern',price:130000,desc:'Vở kịch nổi tiếng về sự hòa hợp giữa tâm hồn và thể xác.'},
  {id:242,name:'Nhân danh công lý',author:'Lưu Quang Vũ',cat:'modern',price:90000,desc:'Vở kịch của Lưu Quang Vũ.'},
  {id:243,name:'Tôi và chúng ta',author:'Lưu Quang Vũ',cat:'modern',price:125000,desc:'Vở kịch của Lưu Quang Vũ phản ánh cuộc sống thời đổi mới.'},
  {id:244,name:'Lời nói dối cuối cùng',author:'Lưu Quang Vũ',cat:'modern',price:80000,desc:'Vở kịch của Lưu Quang Vũ.'},
  {id:245,name:'Khi người ta trẻ',author:'Phan Thị Vàng Anh',cat:'modern',price:120000,desc:'Tập truyện ngắn của Phan Thị Vàng Anh.'},
  {id:246,name:'Một cõi đi về',author:'Trịnh Công Sơn',cat:'modern',price:75000,desc:'Tập sách của Trịnh Công Sơn.'},
  {id:247,name:'Tuổi trẻ đáng giá bao nhiêu',author:'Rosie Nguyễn',cat:'modern',price:110000,desc:'Cuốn sách chia sẻ về tuổi trẻ và việc dám sống theo lựa chọn của mình.'},
  {id:248,name:'Cà phê cùng Tony',author:'Tony Buổi Sáng',cat:'modern',price:150000,desc:'Tập bài viết chia sẻ về cuộc sống và công việc.'},
  {id:249,name:'Xách ba lô lên và đi',author:'Huyền Chip',cat:'modern',price:105000,desc:'Cuốn sách ghi lại những chuyến đi vòng quanh thế giới.'},
  {id:250,name:'Đời viết văn của tôi',author:'Nguyên Hồng',cat:'modern',price:140000,desc:'Hồi ký nghề văn của Nguyên Hồng.'}
];
const CATS={classic:'Kinh điển',kids:'Thiếu nhi',modern:'Hiện đại'};
const SIZES={M:{label:'Bìa mềm',extra:0},C:{label:'Bìa cứng',extra:50000}};
const WRAPS={none:{label:'Không gói quà',extra:0},gift:{label:'Giấy đỏ Tết',extra:20000}};
const priceOf=(p,s='M',w='none')=>p.price+SIZES[s].extra+WRAPS[w].extra;
const byId=id=>PRODUCTS.find(p=>p.id==id)||PRODUCTS[0];

function cardHTML(p,i,rv){
  return `<article class="card ${rv?'rv':''}" style="--i:${i};${rv?`--d:${i*.1}s`:''}" data-id="${p.id}">
    <div class="card-art" data-goto="#product-${p.id}">${art(p)}${p.tag?`<span class="tag">${p.tag}</span>`:''}
      <div class="card-actions-float">
        <button type="button" class="qv" data-qv="${p.id}">Xem nhanh</button>
        <a href="#product-${p.id}" class="qv">Chi tiết</a>
      </div>
    </div>
    <div class="card-info"><div><h3><a href="#product-${p.id}">${p.name}</a></h3><p>${p.author}</p></div><div class="price">${money(priceOf(p))}</div></div>
    <button class="btn btn-line" data-add="${p.id}"><span>Thêm vào giỏ</span></button>
  </article>`;
}

/* =========================================================
   KHỞI TẠO NỘI DUNG
========================================================= */
const logo=`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'><rect width='48' height='48' rx='12' fill='#6b4a2b'/><path d='M24 15C20 11 13 11 9 13v21c4-2 11-2 15 2 4-4 11-4 15-2V13c-4-2-11-2-15 2z' fill='#fff'/><path d='M24 15v21' stroke='#6b4a2b' stroke-width='2'/><path d='M30 12v13l3-3 3 3V12z' fill='#e0c391'/></svg>`;
$('.l-flower').innerHTML=logo;
$('.logo-mark').innerHTML=logo;
$('#heroArch .float').innerHTML=anh('banner','Dế Mèn phiêu lưu ký');
$('#storyArch').innerHTML=anh('gioithieu','Truyện Kiều');
$('#featured').innerHTML=[1,4,11,5].map((id,i)=>cardHTML(byId(id),i,true)).join('');

/* =========================================================
   UPGRADE 3: DARK LUXURY THEME TOGGLE (Crossfade View Transition)
========================================================= */
function applyTheme(theme){
  document.documentElement.setAttribute('data-theme',theme);
  try{localStorage.setItem('sv_theme',theme)}catch(e){}
}
applyTheme(localStorage.getItem('sv_theme')||'light');

let themeBusy=false;
$('#themeBtn').addEventListener('click',e=>{
  if(themeBusy) return;
  const root=document.documentElement;
  const next=root.getAttribute('data-theme')==='dark'?'light':'dark';
  const msg=next==='dark'?'Đã bật chế độ Nocturne Dark Luxury':'Đã chuyển sang chế độ Ivory Daylight';

  themeBusy=true;
  root.classList.add('theme-switching'); /* tắt mọi transition con trong lúc đổi theme */
  const finish=()=>{
    root.classList.remove('theme-switching');
    themeBusy=false;
    toast(msg); /* toast sau khi hiệu ứng xong, không tranh GPU với view transition */
  };

  if(document.startViewTransition&&!reduce){
    const vt=document.startViewTransition(()=>applyTheme(next));
    vt.finished.then(finish,finish);
  }else{
    applyTheme(next);
    requestAnimationFrame(()=>requestAnimationFrame(finish));
  }
});

/* =========================================================
   UPGRADE 1: PRODUCT DETAIL PAGE + INTERACTIVE ZOOM
========================================================= */
let pdState={id:1,size:'M',wrap:'none',mode:'',qty:1,zoomed:false};

function renderProductDetail(id){
  const p=byId(id);
  pdState={id:p.id,size:'M',wrap:'none',mode:'',qty:1,zoomed:false};
  $('#pdCrumb').textContent=p.name;
  $('#pdCat').textContent=CATS[p.cat];
  $('#pdTitle').textContent=p.name;
  $('#pdDesc').textContent=p.desc;
  $('#pdInfo').textContent=`Tác giả: ${p.author} · Dòng sách: ${CATS[p.cat]}`;
  $('#pdQty').textContent='1';
  $('#pdNoteInput').value='';
  $('#pdNotePreview').textContent='“Chúc bạn đọc sách thật vui”';

  $$('#pdSizes .pd-size-btn').forEach(b=>b.classList.toggle('on',b.dataset.size==='M'));
  $('#pdSizeLabel').textContent=SIZES.M.label;
  $$('#pdWraps .pd-wrap-btn').forEach(b=>b.classList.toggle('on',b.dataset.wrap==='none'));
  $('#pdWrapLabel').textContent=WRAPS.none.label;

  updatePdGallery();
  updatePdPrice();

  // Related products
  const rel=PRODUCTS.filter(x=>x.id!==p.id).sort((a,b)=>(b.cat===p.cat)-(a.cat===p.cat)).slice(0,4);
  $('#pdRelated').innerHTML=rel.map((x,i)=>cardHTML(x,i,false)).join('');
}

function updatePdGallery(){
  const p=byId(pdState.id);
  $('#pdArtInner').innerHTML=art(p,pdState.mode);
  $$('#pdThumbs .pd-thumb').forEach(btn=>{
    const m=btn.dataset.mode;
    btn.classList.toggle('on',m===pdState.mode);
    $('.th-svg',btn).innerHTML=art(p,m);
  });
}

function updatePdPrice(){
  const p=byId(pdState.id);
  $('#pdPrice').textContent=money(priceOf(p,pdState.size,pdState.wrap)*pdState.qty);
}

$('#pdThumbs').addEventListener('click',e=>{
  const b=e.target.closest('.pd-thumb'); if(!b) return;
  pdState.mode=b.dataset.mode;
  updatePdGallery();
});

$('#pdSizes').addEventListener('click',e=>{
  const b=e.target.closest('.pd-size-btn'); if(!b) return;
  pdState.size=b.dataset.size;
  $$('#pdSizes .pd-size-btn').forEach(x=>x.classList.toggle('on',x===b));
  $('#pdSizeLabel').textContent=SIZES[pdState.size].label;
  updatePdPrice();
});

$('#pdWraps').addEventListener('click',e=>{
  const b=e.target.closest('.pd-wrap-btn'); if(!b) return;
  pdState.wrap=b.dataset.wrap;
  $$('#pdWraps .pd-wrap-btn').forEach(x=>x.classList.toggle('on',x===b));
  $('#pdWrapLabel').textContent=WRAPS[pdState.wrap].label;
  updatePdPrice();
});

$('#pdNoteInput').addEventListener('input',e=>{
  const v=e.target.value.trim();
  $('#pdNotePreview').textContent=`“${v||'Chúc bạn đọc sách thật vui'}”`;
});

$('#pdDec').onclick=()=>{if(pdState.qty>1){pdState.qty--;$('#pdQty').textContent=pdState.qty;updatePdPrice()}};
$('#pdInc').onclick=()=>{pdState.qty++;$('#pdQty').textContent=pdState.qty;updatePdPrice()};

$('#pdAddBtn').onclick=e=>{
  addToCart(pdState.id,pdState.size,e.currentTarget,pdState.qty,pdState.wrap,$('#pdNoteInput').value.trim());
};
$('#pdBuyNowBtn').onclick=e=>{
  addToCart(pdState.id,pdState.size,e.currentTarget,pdState.qty,pdState.wrap,$('#pdNoteInput').value.trim());
  setTimeout(openDrawer,450);
};

// Accordion
$('#pdAcc').addEventListener('click',e=>{
  const h=e.target.closest('.acc-head'); if(!h) return;
  const item=h.parentElement, body=$('.acc-body',item), open=item.classList.toggle('open');
  body.style.maxHeight=open?body.scrollHeight+'px':'0px';
});

// Interactive Zoom on #pdStage
const pdStage=$('#pdStage'), pdLoupe=$('#pdLoupe');
function setZoomPos(clientX,clientY){
  const r=pdStage.getBoundingClientRect();
  const x=Math.max(0,Math.min(1,(clientX-r.left)/r.width));
  const y=Math.max(0,Math.min(1,(clientY-r.top)/r.height));
  pdStage.style.setProperty('--zx',(x*100).toFixed(1)+'%');
  pdStage.style.setProperty('--zy',(y*100).toFixed(1)+'%');
  pdLoupe.style.left=(x*r.width)+'px';
  pdLoupe.style.top=(y*r.height)+'px';
}
pdStage.addEventListener('mouseenter',e=>{
  if(matchMedia('(hover:hover)').matches){
    pdStage.classList.add('zoomed');
    setZoomPos(e.clientX,e.clientY);
  }
});
pdStage.addEventListener('mousemove',e=>{
  if(pdStage.classList.contains('zoomed')) setZoomPos(e.clientX,e.clientY);
});
pdStage.addEventListener('mouseleave',()=>{
  if(!pdState.zoomed) pdStage.classList.remove('zoomed');
});
pdStage.addEventListener('click',e=>{
  if(e.target.closest('#pdZoomToggle')) return;
  pdState.zoomed=!pdState.zoomed;
  pdStage.classList.toggle('zoomed',pdState.zoomed);
  setZoomPos(e.clientX,e.clientY);
  $('#pdZoomText').textContent=pdState.zoomed?(matchMedia('(hover:none)').matches?'Chạm để thu nhỏ':'Đang khóa Zoom 2.6× (Bấm để thu nhỏ)'):(matchMedia('(hover:none)').matches?'Chạm để phóng to':'Rê chuột hoặc bấm để Zoom 2.6×');
});
$('#pdZoomToggle').addEventListener('click',()=>{
  pdState.zoomed=!pdState.zoomed;
  pdStage.classList.toggle('zoomed',pdState.zoomed);
  $('#pdZoomText').textContent=pdState.zoomed?(matchMedia('(hover:none)').matches?'Chạm để thu nhỏ':'Đang khóa Zoom 2.6× (Bấm để thu nhỏ)'):(matchMedia('(hover:none)').matches?'Chạm để phóng to':'Rê chuột hoặc bấm để Zoom 2.6×');
});

/* =========================================================
   ROUTER + CHUYỂN CẢNH 5 DẢI LỤA MƯỢT MÀ
========================================================= */
const VIEWS=['home','shop','story','contact','product','account','policy'];
const TITLES={
  home:'Sách Việt — Sách nổi tiếng Việt Nam',
  shop:'Tủ sách — Sách Việt',
  story:'Giới thiệu — Sách Việt',
  contact:'Liên hệ — Sách Việt',
  product:'Chi tiết sách — Sách Việt',
  account:'Tài khoản — Sách Việt',
  policy:'Chính sách đổi trả — Sách Việt'
};
const strips=$$('.strip'), tBrand=$('.t-brand'), overlay=$('.transition');
const D=reduce?1:680;
let currentRoute='', currentView=null, busy=false, pending=null;

function parseHash(raw){
  const h=(raw||location.hash).replace(/^#/,'');
  if(h.startsWith('product-')){
    const id=+h.split('-')[1]||1;
    return {key:`product-${id}`,view:'product',id};
  }
  const view=VIEWS.includes(h)?h:'home';
  return {key:view,view};
}

function updateNav(){
  const navView=currentView==='product'?'shop':currentView;
  $$('#nav a').forEach(a=>a.classList.toggle('active',a.dataset.view===navView));
  $$('#mobileMenu a').forEach(a=>a.style.color=a.getAttribute('href')==='#'+navView?'#e0c391':'');
  const a=$('#nav a.active'), ind=$('#nav .ind');
  if(a){ind.style.width=a.offsetWidth+'px';ind.style.transform=`translateX(${a.offsetLeft}px)`}
  else{ind.style.width='0px'}
}

function showView(routeStr,activate=true){
  const r=parseHash(routeStr);
  if(r.view==='product') renderProductDetail(r.id);
  if(r.view==='account') renderAccountView();

  $$('.view').forEach(v=>v.classList.remove('show','active'));
  const v=$('#view-'+r.view);
  $$('.rv',v).forEach(e=>{e.classList.remove('in');io.observe(e)});
  v.classList.add('show');
  void v.offsetWidth;
  scrollTo({top:0,behavior:'instant'});
  currentRoute=r.key;
  currentView=r.view;
  document.title=r.view==='product'?`${byId(r.id).name} — Sách Việt`:TITLES[r.view];
  updateNav();
  if(r.view==='shop') updatePills();
  if(activate) requestAnimationFrame(()=>v.classList.add('active'));
  return v;
}

async function go(rawHash){
  const r=parseHash(rawHash);
  if(busy){pending=r.key;return}
  if(r.key===currentRoute) return;
  busy=true; closeAll();
  overlay.classList.add('on');
  const st=i=>({duration:D,delay:reduce?0:i*65,easing:EASE,fill:'forwards'});
  await Promise.all([
    ...strips.map((s,i)=>s.animate([{transform:'translateY(100%)'},{transform:'translateY(0)'}],st(i)).finished),
    tBrand.animate([{opacity:0,transform:'translateY(24px) scale(.94)'},{opacity:1,transform:'none'}],{duration:D,delay:reduce?0:D*.3,easing:'ease',fill:'forwards'}).finished
  ]);
  const v=showView(r.key,false);
  await sleep(reduce?0:260);
  tBrand.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateY(-24px)'}],{duration:D*.5,easing:'ease',fill:'forwards'});
  setTimeout(()=>v.classList.add('active'),D*.5);
  await Promise.all(strips.map((s,i)=>s.animate([{transform:'translateY(0)'},{transform:'translateY(-100%)'}],st(i)).finished));
  overlay.classList.remove('on');
  busy=false;
  if(pending&&pending!==currentRoute){const n=pending;pending=null;go(n)}else pending=null;
}

window.addEventListener('hashchange',()=>go(location.hash));
document.addEventListener('click',e=>{
  const gotoCard=e.target.closest('[data-goto]');
  if(gotoCard&&!e.target.closest('button,a')){
    location.hash=gotoCard.dataset.goto;
    return;
  }
  const a=e.target.closest('a[href^="#"]');
  if(!a) return;
  const h=a.getAttribute('href').slice(1);
  if(!h) return;
  e.preventDefault();
  closeAll();
  if(location.hash.slice(1)!==h) location.hash=h;
  else scrollTo({top:0,behavior:'smooth'});
});

/* =========================================================
   REVEAL + COUNTERS
========================================================= */
function countUp(el){
  const to=+el.dataset.count, suf=el.dataset.suffix||'', t0=performance.now()+700, dur=2000;
  (function tick(t){
    const k=Math.min(Math.max((t-t0)/dur,0),1), e=1-Math.pow(1-k,4);
    el.textContent=Math.round(to*e)+suf;
    if(k<1) requestAnimationFrame(tick);
  })(performance.now());
}
const io=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting) return;
  const t=e.target;
  if(!t.classList.contains('in')){t.classList.add('in');$$('[data-count]',t).forEach(countUp)}
}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
$$('.rv').forEach(e=>io.observe(e));
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&!e.target.dataset.done){e.target.dataset.done=1;countUp(e.target)}}),{threshold:.5});
$$('[data-count]').forEach(el=>{if(!el.closest('.rv')||el.closest('.hero-stats'))cio.observe(el)});

/* =========================================================
   SHOP: lọc / sắp xếp
========================================================= */
let cat='all', sortBy='def', query='';
const searchNorm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/\s+/g,' ').trim();
const SHOP_PAGE=24, IO_OK='IntersectionObserver' in window;
const SEARCH_IDX=new Map(PRODUCTS.map(p=>[p.id,searchNorm(p.name+' '+p.author)]));
let shopList=[], shopShown=0, shopTimer=0;
const shopMore=$('#shopMore');
function paintMore(){
  const old=IO_OK?SHOP_PAGE:shopList.length, next=shopList.slice(shopShown,shopShown+old);
  if(!next.length) return;
  $('#shopGrid').insertAdjacentHTML('beforeend',next.map((p,i)=>cardHTML(p,i%12,false)).join(''));
  shopShown+=next.length;
}
function renderShop(animate=true){
  const grid=$('#shopGrid');
  const apply=()=>{
    let list=PRODUCTS.filter(p=>cat==='all'||p.cat===cat);
    const q=searchNorm(query);
    if(q){const words=q.split(' ');list=list.filter(p=>{const hay=SEARCH_IDX.get(p.id);return words.every(w=>hay.includes(w))})}
    if(sortBy==='asc') list=[...list].sort((a,b)=>a.price-b.price);
    if(sortBy==='desc') list=[...list].sort((a,b)=>b.price-a.price);
    shopList=list; shopShown=0;
    grid.innerHTML=list.length?'':'<div class="empty-res"><h3>Không tìm thấy cuốn sách nào</h3><p>Thử từ khóa khác hoặc chọn dòng sách khác.</p></div>';
    paintMore();
    $('#count').textContent=`Hiển thị ${list.length} cuốn sách`+(cat!=='all'?` trong "${CATS[cat]}"`:'')+(q?` cho từ khóa "${query.trim()}"`:'');
    grid.classList.remove('swap');
  };
  clearTimeout(shopTimer);
  if(!animate){apply();return}
  grid.classList.add('swap');
  shopTimer=setTimeout(apply,380);
}
/* Tự tải thêm khi cuộn gần cuối; nút "Xem thêm" là phương án dự phòng */
function fillShop(){
  if(!shopMore.offsetParent||shopShown>=shopList.length) return;
  if(shopMore.getBoundingClientRect().top<innerHeight+700){paintMore();requestAnimationFrame(fillShop)}
}
if('IntersectionObserver' in window) new IntersectionObserver(es=>{if(es[0].isIntersecting) fillShop()},{rootMargin:'700px 0px'}).observe(shopMore);

function updatePills(){
  const on=$('#pills .pill.on'), bg=$('#pills .pill-bg');
  if(on){bg.style.width=on.offsetWidth+'px';bg.style.transform=`translateX(${on.offsetLeft}px)`}
}
$('#pills').addEventListener('click',e=>{
  const b=e.target.closest('.pill'); if(!b||b.dataset.cat===cat) return;
  $$('#pills .pill').forEach(x=>x.classList.toggle('on',x===b));
  cat=b.dataset.cat; updatePills(); renderShop();
});
$('#sort').addEventListener('change',e=>{sortBy=e.target.value;renderShop()});
/* Thanh tìm kiếm */
const sInput=$('#searchInput'), sClear=$('#searchClear'), sBar=$('#searchbar');
let sTimer;
function onSearch(){
  query=sInput.value; sClear.hidden=!query; sBar.classList.toggle('has-val',!!query);
  clearTimeout(sTimer); sTimer=setTimeout(()=>renderShop(false),160);
}
sInput.addEventListener('input',onSearch);
sClear.addEventListener('click',()=>{sInput.value='';onSearch();sInput.focus()});
sInput.addEventListener('keydown',e=>{if(e.key==='Escape'&&sInput.value){sInput.value='';onSearch()}});
addEventListener('keydown',e=>{
  if(e.key==='/'&&currentView==='shop'&&!/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)){e.preventDefault();sInput.focus()}
});
renderShop(false);

/* =========================================================
   GIỎ HÀNG (Hỗ trợ size, wrap, lời chúc)
========================================================= */
let cart=[];
try{cart=JSON.parse(localStorage.getItem('sv_cart')||'[]').filter(i=>byId(i.id))}catch(e){}
const FREE=300000;
function save(){localStorage.setItem('sv_cart',JSON.stringify(cart))}
function totals(){return cart.reduce((s,i)=>s+priceOf(byId(i.id),i.size,i.wrap||'none')*i.qty,0)}
function renderCart(){
  const list=$('#cartList'), count=cart.reduce((s,i)=>s+i.qty,0), total=totals();
  const badge=$('#badge'); badge.textContent=count; badge.classList.toggle('show',count>0);
  $('#cartTotal').textContent=money(total);
  const left=FREE-total;
  $('#ship').innerHTML=(left>0?`Mua thêm <b>${money(left)}</b> để được <b>miễn phí giao hàng</b>`:`🎉 Bạn đã được <b>miễn phí giao hàng</b>`)+`<div class="bar"><i style="width:${Math.min(100,total/FREE*100)}%"></i></div>`;
  list.innerHTML=cart.length?cart.map(i=>{
    const p=byId(i.id), w=i.wrap||'none';
    return `<li class="ci" data-key="${i.id}-${i.size}-${w}"><div class="ci-art">${art(p)}</div><div class="ci-info"><h4><a href="#product-${p.id}">${p.name}</a></h4><small>${SIZES[i.size].label} · ${WRAPS[w].label}</small>${i.note?`<small style="color:var(--rose)">💌 “${esc(i.note)}”</small>`:''}<div class="qty"><button data-dec aria-label="Giảm">−</button><span>${i.qty}</span><button data-inc aria-label="Tăng">+</button></div></div><div class="ci-right"><b>${money(priceOf(p,i.size,w)*i.qty)}</b><button data-rm>Xóa</button></div></li>`;
  }).join(''):`<li class="empty"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 016 0v2"/></svg><p>Giỏ hàng đang trống.<br>Hãy chọn một cuốn sách hay nhé.</p></li>`;
}
function fly(from){
  if(!from||reduce) return;
  const a=from.getBoundingClientRect(), b=$('#cartBtn').getBoundingClientRect();
  const d=document.createElement('div'); d.className='flying';
  d.style.left=(a.left+a.width/2-9)+'px'; d.style.top=(a.top+a.height/2-9)+'px';
  document.body.appendChild(d);
  const dx=b.left+b.width/2-a.left-a.width/2, dy=b.top+b.height/2-a.top-a.height/2;
  d.animate([{transform:'translate(0,0) scale(1)'},{transform:`translate(${dx*.5}px,${dy-120}px) scale(1.4)`,offset:.5},{transform:`translate(${dx}px,${dy}px) scale(.3)`,opacity:.4}],{duration:900,easing:'cubic-bezier(.5,0,.3,1)'}).finished.then(()=>d.remove());
}
function addToCart(id,size='M',from,qty=1,wrap='none',note=''){
  const f=cart.find(i=>i.id==id&&i.size===size&&(i.wrap||'none')===wrap);
  if(f){
    f.qty+=qty;
    if(note&&f.note!==note) f.note=f.note?f.note+'; '+note:note;
  }
  else cart.push({id:+id,size,wrap,note,qty});
  save(); fly(from);
  setTimeout(()=>{renderCart();const b=$('#badge');b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump')},reduce?0:700);
  toast(`Đã thêm “${byId(id).name}” vào giỏ hàng`,'success','Đã thêm vào giỏ');
}
$('#cartList').addEventListener('click',e=>{
  const li=e.target.closest('.ci'); if(!li) return;
  const [id,size,wrap]=li.dataset.key.split('-'), it=cart.find(i=>i.id==id&&i.size===size&&(i.wrap||'none')===wrap);
  if(!it) return;
  if(e.target.closest('[data-inc]')) it.qty++;
  else if(e.target.closest('[data-dec]')){it.qty--;if(it.qty<1)cart=cart.filter(x=>x!==it)}
  else if(e.target.closest('[data-rm]')){
    li.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateX(60px)'}],{duration:400,easing:'ease'}).finished.then(()=>{cart=cart.filter(x=>x!==it);save();renderCart()});
    return;
  }else return;
  save(); renderCart();
});
renderCart();

/* =========================================================
   UPGRADE 2: ĐĂNG NHẬP / ĐĂNG KÝ & LỊCH SỬ ĐƠN HÀNG (localStorage)
========================================================= */
let users=[], currentUser=null, orders=[];
try{users=JSON.parse(localStorage.getItem('sv_users')||'[]')}catch(e){}
try{currentUser=JSON.parse(localStorage.getItem('sv_user')||'null')}catch(e){}
try{orders=JSON.parse(localStorage.getItem('sv_orders')||'[]')}catch(e){}
const esc=v=>String(v==null?'':v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
async function hashPass(email,pass){
  try{
    if(!(window.crypto&&crypto.subtle)) return pass;
    const buf=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('sv1|'+email+'|'+pass));
    return 'h1:'+[...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,'0')).join('');
  }catch(e){return pass}
}
const publicUser=u=>({name:u.name,email:u.email,phone:u.phone||'',address:u.address||''});
/* dọn dữ liệu cũ: bỏ mật khẩu khỏi phiên đăng nhập, gộp tài khoản trùng email (giữ bản đầu tiên) */
if(currentUser) currentUser=publicUser(currentUser);
users=users.filter((u,i)=>u&&u.email&&users.findIndex(x=>x&&x.email===u.email)===i);

function seedSampleOrdersIfEmpty(email){
  if(orders.some(o=>o.email===email)) return;
  const sample=[
    {code:'#SV000001',email,recipient:'Bạn đọc mẫu',phone:'0000 000 000',address:'Địa chỉ mẫu',note:'Chúc bạn đọc sách vui',
     createdAt:'Đơn mẫu',step:4,status:'Đã giao (đơn mẫu)',total:255000,
     items:[{id:1,size:'C',wrap:'gift',qty:1},{id:5,size:'M',wrap:'none',qty:1}]},
    {code:'#SV000002',email,recipient:'Bạn đọc mẫu',phone:'0000 000 000',address:'Địa chỉ mẫu',note:'',
     createdAt:'Đơn mẫu',step:2,status:'Đang đóng gói (đơn mẫu)',total:160000,
     items:[{id:4,size:'M',wrap:'gift',qty:1}]}
  ];
  orders=[...sample,...orders];
  localStorage.setItem('sv_orders',JSON.stringify(orders));
}

function saveAuth(){
  localStorage.setItem('sv_users',JSON.stringify(users));
  localStorage.setItem('sv_user',JSON.stringify(currentUser?publicUser(currentUser):null));
  updateHeaderUser();
}

function updateHeaderUser(){
  const av=$('#userAvatar'), lb=$('#userLabel');
  if(currentUser){
    av.textContent=currentUser.name.trim().charAt(0).toUpperCase();
    lb.textContent=currentUser.name.split(' ').slice(-1)[0];
  }else{
    av.innerHTML=`<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="8" r="4"/><path d="M4 20c1.8-4 14.2-4 16 0"/></svg>`;
    lb.textContent='Tài khoản';
  }
}
updateHeaderUser();

function renderAccountView(){
  const guest=$('#authGuest'), member=$('#authMember');
  if(!currentUser){
    guest.classList.remove('hidden');
    member.classList.add('hidden');
    return;
  }
  guest.classList.add('hidden');
  member.classList.remove('hidden');

  $('#dashAvatar').textContent=currentUser.name.trim().charAt(0).toUpperCase();
  $('#dashName').textContent=`Xin chào, ${currentUser.name}`;
  $('#dashMeta').textContent=`${currentUser.email} · ${currentUser.phone||'Chưa cập nhật SĐT'} · ${currentUser.address||'Chưa có địa chỉ mặc định'}`;

  $('#adInput').value=currentUser.address||'';

  const myOrders=orders.filter(o=>o.email&&o.email===currentUser.email);
  const spent=myOrders.reduce((s,o)=>s+o.total,0);
  $('#statOrders').textContent=myOrders.length;
  $('#statSpent').textContent=money(spent);

  const stepLabels=['Đã xác nhận','Đang đóng gói','Đang giao','Hoàn tất'];
  $('#ordersList').innerHTML=myOrders.length?myOrders.map(o=>`
    <article class="order-card">
      <div class="order-top">
        <div><span class="order-code">${esc(o.code)}</span><span class="order-date">${esc(o.createdAt)}</span></div>
        <span class="order-status-badge">✦ ${esc(o.status)}</span>
      </div>
      <div class="order-steps">
        ${stepLabels.map((st,idx)=>`<div class="o-step ${idx<(o.step||2)?'done':''}"><i>${idx<(o.step||2)?'✓':idx+1}</i><span>${st}</span></div>`).join('')}
      </div>
      <div class="order-items">
        ${o.items.map(it=>{
          const p=byId(it.id), w=it.wrap||'none';
          return `<a href="#product-${p.id}" class="o-item">
            <div class="o-item-art">${art(p)}</div>
            <div><h4>${p.name}</h4><small>${SIZES[it.size||'M'].label} · ${WRAPS[w].label}</small><small>SL: ${it.qty} × ${money(priceOf(p,it.size||'M',w))}</small></div>
          </a>`;
        }).join('')}
      </div>
      <div class="order-foot">
        <div class="order-meta">
          <div>📍 <b>Người nhận:</b> ${esc(o.recipient)} (${esc(o.phone)}) — ${esc(o.address)}</div>
          ${o.note?`<div>💌 <b>Lời chúc:</b> “${esc(o.note)}”</div>`:''}
        </div>
        <div style="display:flex;align-items:center;gap:1rem;flex-wrap:wrap">
          <div class="order-total">Tổng cộng:<b>${money(o.total)}</b></div>
          <button type="button" class="btn btn-line" data-reorder="${esc(o.code)}" style="padding:.75rem 1.4rem"><span>Đặt lại đơn này</span></button>
        </div>
      </div>
    </article>
  `).join(''):`<div class="order-card" style="text-align:center;padding:4rem 2rem"><p style="color:var(--muted);margin-bottom:1.4rem">Bạn chưa có đơn nào. Hãy khám phá tủ sách nhé.</p><a href="#shop" class="btn btn-primary"><span>Khám phá bộ sưu tập</span></a></div>`;
}

// Switch Login / Register tabs
$$('.auth-tab').forEach(btn=>btn.addEventListener('click',()=>{
  $$('.auth-tab').forEach(b=>b.classList.toggle('on',b===btn));
  const isLogin=btn.dataset.tab==='login';
  $('#loginForm').classList.toggle('hidden',!isLogin);
  $('#registerForm').classList.toggle('hidden',isLogin);
}));

// Demo VIP 1-Click Login
$('#demoLoginBtn').addEventListener('click',()=>{
  currentUser={name:'Bạn đọc mẫu',email:'bandoc@example.com',phone:'0000 000 000',address:'Địa chỉ mẫu'};
  seedSampleOrdersIfEmpty(currentUser.email);
  saveAuth();
  renderAccountView();
  
  toast('Đã đăng nhập tài khoản mẫu với 2 đơn hàng mẫu.');
});

$('#loginForm').addEventListener('submit',async e=>{
  e.preventDefault();
  const email=$('#liEmail').value.trim().toLowerCase(), pass=$('#liPass').value;
  const u=users.find(x=>x.email===email);
  const h=await hashPass(email,pass);
  const stored=u?String(u.pass||''):'';
  const ok=u&&(stored===h||(!stored.startsWith('h1:')&&stored===pass));
  if(!ok){toast('Email hoặc mật khẩu không đúng.','error','Đăng nhập thất bại');return}
  if(stored!==h){u.pass=h} /* nâng cấp mật khẩu cũ (chữ thường) sang dạng băm */
  currentUser=publicUser(u);
  saveAuth();
  renderAccountView();
  e.target.reset();
  toast(`Chào mừng trở lại, ${u.name}!`,'success','Đăng nhập thành công');
});

$('#registerForm').addEventListener('submit',async e=>{
  e.preventDefault();
  const name=$('#rgName').value.trim(), phone=$('#rgPhone').value.trim(),
        email=$('#rgEmail').value.trim().toLowerCase(), pass=$('#rgPass').value, pass2=$('#rgPass2').value;
  const digits=phone.replace(/\D/g,'');
  if(!name){toast('Vui lòng nhập họ và tên.','error','Đăng ký thất bại');return}
  if(digits.length<9||digits.length>11){toast('Số điện thoại chưa hợp lệ.','error','Đăng ký thất bại');return}
  if(pass.length<6){toast('Mật khẩu cần ít nhất 6 ký tự.','error','Đăng ký thất bại');return}
  if(pass!==pass2){toast('Mật khẩu xác nhận không khớp.','error','Đăng ký thất bại');return}
  if(users.some(x=>x.email===email)){toast('Email này đã được đăng ký. Hãy đăng nhập.','error','Đăng ký thất bại');return}
  const u={name,phone,email,address:'',pass:await hashPass(email,pass)};
  users.push(u);
  saveAuth();
  e.target.reset();
  $('.auth-tab[data-tab="login"]').click();
  $('#liEmail').value=u.email;
  $('#liPass').focus();
  toast(`Tạo tài khoản thành công! Chào mừng ${u.name}.`,'success','Tạo tài khoản thành công');
});

// Lưu địa chỉ nhận sách
$('#addrForm').addEventListener('submit',e=>{
  e.preventDefault();
  const address=$('#adInput').value.trim();
  if(!address){toast('Vui lòng nhập địa chỉ.','error','Lưu thất bại');return}
  currentUser.address=address;
  const u=users.find(x=>x.email===currentUser.email);
  if(u) u.address=address;
  saveAuth();
  renderAccountView();
  toast('Đã lưu địa chỉ nhận sách.','success','Lưu thành công');
});

$('#logoutBtn').addEventListener('click',()=>{
  currentUser=null;
  saveAuth();
  renderAccountView();
  toast('Đã đăng xuất khỏi tài khoản');
});

// Reorder button
$('#ordersList').addEventListener('click',e=>{
  const btn=e.target.closest('[data-reorder]'); if(!btn) return;
  const ord=orders.find(o=>o.code===btn.dataset.reorder); if(!ord) return;
  ord.items.forEach(it=>addToCart(it.id,it.size||'M',btn,it.qty||1,it.wrap||'none'));
  setTimeout(openDrawer,450);
});

/* =========================================================
   DRAWER + MODAL + CHECKOUT LƯU VÀO LỊCH SỬ
========================================================= */
const backdrop=$('#backdrop'), drawer=$('#drawer');
function lock(){document.body.classList.add('lock')}
function unlock(){if(!$('.modal.open')&&!drawer.classList.contains('open')&&!$('#mobileMenu.open'))document.body.classList.remove('lock')}
function openDrawer(){renderCart();drawer.classList.add('open');backdrop.classList.add('open');lock()}
function closeAll(){
  drawer.classList.remove('open');$$('.modal').forEach(m=>m.classList.remove('open'));backdrop.classList.remove('open');closeMobile();unlock();
}
$('#cartBtn').onclick=openDrawer;
backdrop.onclick=closeAll;
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeAll()});
document.addEventListener('click',e=>{if(e.target.closest('[data-close]'))closeAll();if(e.target.classList.contains('modal'))closeAll()});

// Quick view
let qvP=null, qvSize='M';
function openQV(id){
  qvP=byId(id); qvSize='M';
  $('#qvArt').innerHTML=art(qvP);
  $('#qvCat').textContent=CATS[qvP.cat];
  $('#qvName').textContent=qvP.name;
  $('#qvDesc').textContent=qvP.desc;
  $('#qvDetailLink').setAttribute('href',`#product-${qvP.id}`);
  $('#qvSizes').innerHTML=Object.entries(SIZES).map(([k,v])=>`<button class="size ${k==='M'?'on':''}" data-size="${k}">${v.label}</button>`).join('');
  $('#qvPrice').textContent=money(priceOf(qvP,'M'));
  $('#qvModal').classList.add('open');backdrop.classList.add('open');lock();
}
$('#qvSizes').addEventListener('click',e=>{
  const b=e.target.closest('.size'); if(!b) return;
  qvSize=b.dataset.size; $$('.size').forEach(x=>x.classList.toggle('on',x===b));
  $('#qvPrice').textContent=money(priceOf(qvP,qvSize));
});
$('#qvAdd').onclick=e=>{addToCart(qvP.id,qvSize,e.currentTarget);setTimeout(()=>{closeAll();setTimeout(openDrawer,350)},500)};

document.addEventListener('click',e=>{
  const add=e.target.closest('[data-add]'); if(add) addToCart(add.dataset.add,'M',add);
  const qv=e.target.closest('[data-qv]'); if(qv) openQV(qv.dataset.qv);
});

// Checkout
function gopLoiNhan(){
  const coNhan=cart.filter(i=>i.note);
  if(cart.length===1) return coNhan.length?coNhan[0].note:'';
  return coNhan.map(i=>byId(i.id).name+': '+i.note).join('; ');
}
let loiNhanTuDien='';
$('#checkoutBtn').onclick=()=>{
  if(!cart.length){toast('Giỏ hàng đang trống — hãy chọn một cuốn sách nhé');return}
  drawer.classList.remove('open');
  if(currentUser){
    $('#on').value=currentUser.name||'';
    $('#op').value=currentUser.phone||'';
    $('#oa').value=currentUser.address||'';
  }
  const om=$('#om');
  if(!om.value||om.value===loiNhanTuDien){
    loiNhanTuDien=gopLoiNhan();
    om.value=loiNhanTuDien;
  }

  const sub=totals(), ship=sub>=FREE?0:30000;
  $('#coSub').textContent=money(sub);
  $('#coShip').textContent=ship?money(ship):'Miễn phí';
  $('#coTotal').textContent=money(sub+ship);
  $('#coForm').classList.remove('hidden');$('#coDone').classList.add('hidden');
  $('#coModal').classList.add('open');
};

$('#coForm').addEventListener('submit',async e=>{
  e.preventDefault();
  const form=e.target, btn=form.querySelector('button'), label=btn.querySelector('span');
  if(btn.disabled) return;
  if(!cart.length){toast('Giỏ hàng đang trống — hãy chọn một cuốn sách nhé');return}
  const soDienThoai=$('#op').value.replace(/\D/g,'');
  if(soDienThoai.length<9||soDienThoai.length>11){
    toast('Số điện thoại chưa hợp lệ.','error','Đặt hàng thất bại');
    return;
  }
  const code='#SV'+Math.floor(100000+Math.random()*900000);
  const total=totals()+(totals()>=FREE?0:30000);
  const now=new Date();
  const dateStr=`${String(now.getDate()).padStart(2,'0')}/${String(now.getMonth()+1).padStart(2,'0')}/${now.getFullYear()} · ${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;

  const newOrder={
    code,
    email:currentUser?currentUser.email:'',
    recipient:$('#on').value.trim(),
    phone:$('#op').value.trim(),
    address:$('#oa').value.trim(),
    note:$('#om').value.trim(),
    createdAt:dateStr,
    step:1,
    status:'Đã xác nhận',
    total,
    items:cart.map(i=>({...i}))
  };
  btn.disabled=true;
  label.textContent='Đang gửi...';
  const daGui=await guiEmailDonHang(newOrder);
  btn.disabled=false;
  label.textContent='Xác nhận đặt hàng';
  if(!daGui){
    toast('Chưa xác nhận được đơn hàng. Giỏ hàng vẫn còn, bạn thử lại nhé.','error','Gửi thất bại');
    return;
  }

  /* Chỉ lưu đơn vào lịch sử khi đã đăng nhập; khách vãng lai không bị gán tài khoản chung */
  const isMember=!!currentUser;
  if(isMember){
    orders.unshift(newOrder);
    localStorage.setItem('sv_orders',JSON.stringify(orders));
  }

  $('#coCode').textContent=code;
  $('#coMsgTail').textContent=isMember?'đã được lưu vào Lịch sử đơn hàng của bạn.':'đã được ghi nhận. Hãy đăng nhập hoặc đăng ký để lưu lịch sử đơn hàng cho lần sau.';
  $('#coViewOrders span').textContent=isMember?'Xem lịch sử đơn hàng':'Đăng nhập / Đăng ký';
  cart=[];save();renderCart();
  $('#coForm').classList.add('hidden');$('#coDone').classList.remove('hidden');

  form.reset();
  if(!$('#coModal').classList.contains('open')) toast('Đơn hàng đã được gửi.','success');
});
function guiEmailDonHang(don){
  const items=don.items.map(i=>{
    const p=byId(i.id), w=i.wrap||'none';
    return {
      ten:p.name,
      anh:REAL_IMAGES['sach'+p.id][0],
      loai:SIZES[i.size].label+' · '+WRAPS[w].label,
      sl:i.qty,
      tien:money(priceOf(p,i.size,w)*i.qty)
    };
  });
  const tienHang=don.items.reduce((s,i)=>s+priceOf(byId(i.id),i.size,i.wrap||'none')*i.qty,0);

  return fetch(GAS_URL,{
    method:'POST',
    body:new URLSearchParams({
      type:'order',
      code:don.code,
      name:don.recipient,
      phone:don.phone,
      address:don.address,
      note:don.note,
      items:JSON.stringify(items),
      ship:money(don.total-tienHang),
      total:money(don.total)
    })
  })
  .then(res=>res.json())
  .then(data=>data.success===true)
  .catch(()=>false);
}

$('#coViewOrders').onclick=()=>{closeAll();location.hash='account'};
$('#coBack').onclick=()=>{closeAll();location.hash='shop'};

/* =========================================================
   TOAST + FORMS + MOBILE MENU + TESTIMONIALS
========================================================= */
let tt;
const TOAST_ICONS={
  success:'<svg viewBox="0 0 24 24"><circle class="c" cx="12" cy="12" r="10"/><path class="k" d="M7.5 12.5l3 3 6-6.5"/></svg>',
  error:'<svg viewBox="0 0 24 24"><circle class="c" cx="12" cy="12" r="10"/><path class="k" d="M12 7.5v5.5M12 16.5h.01"/></svg>',
  info:'<svg viewBox="0 0 24 24"><circle class="c" cx="12" cy="12" r="10"/><path class="k" d="M12 11v5.5M12 7.5h.01"/></svg>'
};
const TOAST_TITLES={success:'Thành công',error:'Có lỗi xảy ra',info:'Thông báo'};
function hideToast(){clearTimeout(tt);$('#toast').classList.remove('show','run')}
function toast(msg,type='info',title){
  const t=$('#toast');
  t.classList.remove('success','error','info','run'); t.classList.add(type);
  $('.t-ico',t).innerHTML=TOAST_ICONS[type]||TOAST_ICONS.info;
  $('.t-title',t).textContent=title||TOAST_TITLES[type]||TOAST_TITLES.info;
  $('.t-msg',t).textContent=msg;
  void t.offsetWidth;
  t.classList.add('show','run');
  clearTimeout(tt); tt=setTimeout(hideToast,3600);
}
$('#toast .t-x').addEventListener('click',hideToast);
$('#newsForm').addEventListener('submit',async e=>{
  e.preventDefault();
  const form=e.target, btn=form.querySelector('button');
  if(btn.disabled)return;
  btn.disabled=true;
  try{
    const res=await fetch(GAS_URL,{method:'POST',body:new URLSearchParams({type:'newsletter',email:form.querySelector('input').value})});
    if(!(await res.json()).success)throw new Error();
    toast('Cảm ơn bạn! Bạn đã đăng ký nhận bản tin.','success','Đăng ký thành công');
    form.reset();
  }catch(err){
    toast('Chưa đăng ký được, bạn thử lại sau nhé.','error');
  }finally{btn.disabled=false;}
});
/* Gửi email thật qua Google Apps Script — dán URL ứng dụng web (kết thúc bằng /exec) vào dòng dưới */
const GAS_URL='https://script.google.com/macros/s/AKfycbwBzFIauqAMfrQh6V4eZU9FD8dW1vCtVQ1Uqxjqf-kRpCN9UrW-lkxOLM9ZaUWdN1A/exec';
$('#contactForm').addEventListener('submit',async e=>{
  e.preventDefault();
  const form=e.target, btn=form.querySelector('button');
  if(!GAS_URL){toast('Chưa cấu hình URL Apps Script để gửi email.','error');return;}
  if($('#cw').value){form.reset();form.style.minHeight=form.offsetHeight+'px';form.classList.add('sent');return;} /* honeypot: bot điền ô ẩn → bỏ qua, giả vờ thành công */
  const label=btn.querySelector('span'), old=label.textContent;
  btn.disabled=true; label.textContent='Đang gửi...';
  try{
    const res=await fetch(GAS_URL,{
      method:'POST',
      body:new URLSearchParams({
        name:$('#cn').value,
        phone:$('#cp').value,
        email:$('#ce').value,
        message:$('#cm').value,
        website:$('#cw').value
      })
    });
    const data=await res.json();
    if(data.success){form.reset();form.style.minHeight=form.offsetHeight+'px';form.classList.add('sent');}
    else{toast('Gửi không thành công, vui lòng thử lại.');}
  }catch(err){
    toast('Không gửi được, vui lòng thử lại.','error','Gửi thất bại');
  }finally{
    btn.disabled=false; label.textContent=old;
  }
});

$('#formAgain').addEventListener('click',()=>{const f=$('#contactForm');f.classList.remove('sent');f.style.minHeight='';$('#cn').focus()});

function closeMobile(){$('#mobileMenu').classList.remove('open');unlock()}
$('#burger').onclick=()=>{const m=$('#mobileMenu');m.classList.toggle('open');m.classList.contains('open')?lock():unlock()};

(function(){
  const slides=$$('.slide'), dots=$$('#dots button'); let i=0,timer;
  function set(n){
    if(n===i) return;
    slides[i].classList.remove('on');slides[i].classList.add('off');
    const prev=slides[i]; setTimeout(()=>prev.classList.remove('off'),900);
    dots[i].classList.remove('on'); i=n; slides[i].classList.add('on'); dots[i].classList.add('on');
  }
  const auto=()=>{clearInterval(timer);timer=setInterval(()=>set((i+1)%slides.length),6000)};
  dots.forEach((d,n)=>d.onclick=()=>{set(n);auto()});
  auto();
})();

/* =========================================================
   HIỆU ỨNG TƯƠNG TÁC: cursor, magnetic, tilt, ripple, parallax
========================================================= */
if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!reduce){
  const ring=$('.cursor'), dot=$('.cursor-dot'); let mx=-100,my=-100,rx=-100,ry=-100;
  addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;dot.style.transform=`translate(${mx}px,${my}px)`});
  document.addEventListener('mouseover',e=>ring.classList.toggle('hover',!!e.target.closest('a,button,input,select,textarea,.card-art,.pill,.pd-stage')));

  document.addEventListener('mousemove',e=>{
    const m=e.target.closest('.magnetic'); if(!m) return;
    const r=m.getBoundingClientRect();
    m.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.25}px,${(e.clientY-r.top-r.height/2)*.35}px)`;
  });
  document.addEventListener('mouseout',e=>{const m=e.target.closest('.magnetic');if(m&&!m.contains(e.relatedTarget)){m.style.transition='transform .7s '+getComputedStyle(document.documentElement).getPropertyValue('--ease');m.style.transform='';setTimeout(()=>m.style.transition='',700)}});

  let tiltEv=null, tiltRaf=0;
  document.addEventListener('mousemove',e=>{
    if(!e.target.closest('[data-tilt]')) return;
    tiltEv=e; if(tiltRaf) return;
    tiltRaf=requestAnimationFrame(()=>{
      tiltRaf=0; const ev=tiltEv, t=ev.target.closest('[data-tilt]'); if(!t) return;
      const r=t.getBoundingClientRect(), x=(ev.clientX-r.left)/r.width-.5, y=(ev.clientY-r.top)/r.height-.5;
      t.style.setProperty('--ry',(x*10).toFixed(2)+'deg');t.style.setProperty('--rx',(-y*10).toFixed(2)+'deg');
    });
  });
  document.addEventListener('mouseout',e=>{const t=e.target.closest('[data-tilt]');if(t&&!t.contains(e.relatedTarget)){t.style.setProperty('--rx','0deg');t.style.setProperty('--ry','0deg')}});

  ['#view-home .hero','#view-story .story-hero'].forEach(sel=>{
    const el=$(sel); if(!el) return;
    el.addEventListener('mousemove',e=>{const r=el.getBoundingClientRect();el.style.setProperty('--mx',((e.clientX-r.left)/r.width-.5).toFixed(3));el.style.setProperty('--my',((e.clientY-r.top)/r.height-.5).toFixed(3))});
  });
}

document.addEventListener('click',e=>{
  const b=e.target.closest('.btn'); if(!b) return;
  const r=b.getBoundingClientRect(), s=Math.max(r.width,r.height), el=document.createElement('span');
  el.className='ripple'; el.style.cssText=`width:${s}px;height:${s}px;left:${e.clientX-r.left-s/2}px;top:${e.clientY-r.top-s/2}px`;
  b.appendChild(el); setTimeout(()=>el.remove(),800);
});

let lastY=0,ticking=false;
function onScroll(){
  const y=scrollY, h=document.documentElement.scrollHeight-innerHeight;
  $('.progress').style.transform=`scaleX(${h>0?y/h:0})`;
  const tt=$('#toTop');
  if(tt){tt.classList.toggle('show',y>600);tt.style.setProperty('--p',h>0?Math.min(1,y/h):0)}
  const hd=$('#header');
  hd.classList.toggle('scrolled',y>30);
  hd.classList.toggle('hide',y>lastY&&y>400&&!document.body.classList.contains('lock'));
  lastY=y;
  $$('.view.show [data-speed]').forEach(el=>{
    const r=el.parentElement.getBoundingClientRect();
    el.style.transform=`translate3d(0,${(r.top+r.height/2-innerHeight/2)*el.dataset.speed*-1}px,0)`;
  });
  ticking=false;
}
addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(onScroll)}},{passive:true});
$('#toTop')?.addEventListener('click',()=>scrollTo({top:0,behavior:reduce?'auto':'smooth'}));
addEventListener('resize',()=>{updateNav();if(currentView==='shop')updatePills()});

/* =========================================================
   KHỞI ĐỘNG
========================================================= */
(async function init(){
  const start=performance.now();
  await sleep(Math.max(0,150-(performance.now()-start)));
  const r=parseHash(location.hash);
  const v=showView(r.key,false);
  $('.loader').classList.add('hide');
  setTimeout(()=>v.classList.add('active'),500);
  onScroll();
})();

// Máy cảm ứng không có chuột
if(matchMedia('(hover:none)').matches)document.getElementById('pdZoomText').textContent='Chạm để phóng to';

// Thông báo giỏ hàng: hiện bìa cuốn vừa thêm
new MutationObserver(()=>{
  const ico=document.querySelector('#toast .t-ico'), msg=document.querySelector('#toast .t-msg').textContent;
  const p=PRODUCTS.find(x=>msg.includes('“'+x.name+'”'));
  const img=p&&REAL_IMAGES['sach'+p.id];
  ico.classList.toggle('has-cover',!!img);
  ico.style.backgroundImage=img?`url("${img[0]}")`:'';
}).observe(document.querySelector('#toast .t-msg'),{childList:true,characterData:true,subtree:true});
