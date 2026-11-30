const categories = [
  {
    "name": "Earphone",
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796066016/davmvahgyedtjlvgqhar.jpg"
  },
  {
    "name": "Storage",
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796060970/anesftkn6g1zyi1thogi.jpg"
  },
  {
    "name": "Air pods",
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796060642/kkutlfrzocdjra7idddt.jpg"
  },
  {
    "name": "power bank",
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796061245/ofjpfn4lljd86jljck9i.jpg"
  },
  {
    "name": "Car charger",
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796060671/y0xhoi0to1hmjrh5rqow.jpg"
  },
  {
    "name": "Holder",
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796060693/kexr4jpkdyhitx7wtw79.jpg"
  },
  {
    "name": "Adapter",
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796061518/dn3weycpb3ug6hi3igtx.jpg"
  },
  {
    "name": "speaker",
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796060737/wfe5e74pgemdxtl90b28.jpg"
  }
];

const products = [
  {
    "category": "Storage",
    "name": "USB 3.2 (A) 8GB",
    "price": 0,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796069242/m05ie0smprsbhrromwv0.jpg"
  },
  {
    "category": "Storage",
    "name": "USB 3.2 (A) 16GB",
    "price": 0,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796069236/natot7d29e0jjjj7z9nu.jpg"
  },
  {
    "category": "Storage",
    "name": "USB 3.2 (A) 32GB",
    "price": 0,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796069229/gkuhdecbrfqbj8thawua.jpg"
  },
  {
    "category": "Storage",
    "name": "USB 3.2 (A) 64GB",
    "price": 0,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796069222/aq8vbjucuzkwokluozeg.jpg"
  },
  {
    "category": "Storage",
    "name": "USB 3.2 (A) 128GB",
    "price": 0,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796069216/ezgnfevruy9hptrmelpb.jpg"
  },
  {
    "category": "Storage",
    "name": "USB 3.2 (A) 256GB",
    "price": 0,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796069206/avuingenmpzjjpo1g72t.jpg"
  },
  {
    "category": "Storage",
    "name": "Memory 256GB",
    "price": 0,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796068488/qcahf6iznalefkvmmfcw.jpg"
  },
  {
    "category": "Storage",
    "name": "Memory 128GB",
    "price": 0,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796068481/ql1sqalxygiqro1aiu7d.jpg"
  },
  {
    "category": "Storage",
    "name": "Memory 64GB",
    "price": 0,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796068476/f2ejweygyoyzrnuuascq.jpg"
  },
  {
    "category": "Storage",
    "name": "Memory 32GB",
    "price": 0,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796068471/dleofzfqbfrthqwpefry.jpg"
  },
  {
    "category": "Storage",
    "name": "Memory 16GB",
    "price": 0,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796068465/fmzva3yjja2mhtzridxx.jpg"
  },
  {
    "category": "speaker",
    "name": "SPK027L",
    "price": 0,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796068006/pz2suswvnqfdssjg981i.jpg"
  },
  {
    "category": "speaker",
    "name": "SPK027S",
    "price": 0,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796068000/br7ac7cpecx1nwlhoqz3.jpg"
  },
  {
    "category": "speaker",
    "name": "SPK027M",
    "price": 0,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796067979/km89yq9aoqgfiqyamijn.jpg"
  },
  {
    "category": "speaker",
    "name": "SPK026L",
    "price": 0,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796067969/n3rawh7fji40vm9zkezu.jpg"
  },
  {
    "category": "speaker",
    "name": "SPK026S",
    "price": 0,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796067959/vkdeftggtxligdhtegsh.jpg"
  },
  {
    "category": "speaker",
    "name": "SPK026M",
    "price": 0,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796067951/megdljgysygyixvusm8h.jpg"
  },
  {
    "category": "speaker",
    "name": "SPK025",
    "price": 0,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796067938/vcnokh7lhxekxh72k0wm.jpg"
  },
  {
    "category": "speaker",
    "name": "SPK023",
    "price": 0,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796067931/hvde3vxvrwir7ewpx6w0.jpg"
  },
  {
    "category": "speaker",
    "name": "SPK022",
    "price": 0,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796067900/csbv4h85ftumk8thopkw.jpg"
  },
  {
    "category": "speaker",
    "name": "SPK021",
    "price": 0,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796067845/svi3x9hqnybj15nnk8xd.jpg"
  },
  {
    "category": "speaker",
    "name": "SPK020",
    "price": 0,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796067840/ukun9ppkxj9mjgwkpczh.jpg"
  },
  {
    "category": "Air pods",
    "name": "BT057",
    "price": 15,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796063800/uux0lkbwl4tau3rd1yjd.jpg"
  },
  {
    "category": "Air pods",
    "name": "BT058",
    "price": 15,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796063795/jsvbnldyyhetdwenana3.jpg"
  },
  {
    "category": "Air pods",
    "name": "BT059",
    "price": 10,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796063791/yv2fdcvw64t33kqwjgka.jpg"
  },
  {
    "category": "Air pods",
    "name": "BT060",
    "price": 10,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796063786/tcodsqhllr4ezuubmfnl.jpg"
  },
  {
    "category": "Air pods",
    "name": "BT061",
    "price": 15,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796063782/xrdyiur651mrcpipjptr.jpg"
  },
  {
    "category": "Air pods",
    "name": "BT062",
    "price": 15,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796063779/b9nduwhq9tahcoiom4pg.jpg"
  },
  {
    "category": "Air pods",
    "name": "BT022 pro",
    "price": 0,
    "discountedPrice": 15,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796063405/jmntyiayuuygz5zfw1ub.jpg"
  },
  {
    "category": "Air pods",
    "name": "BT021 pro",
    "price": 15,
    "discountedPrice": 20,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796063398/kn3wicylpityyhgxxsg3.jpg"
  },
  {
    "category": "Air pods",
    "name": "BT020 pro",
    "price": 15,
    "discountedPrice": 20,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796063391/ocoibg64omkxybracuiu.jpg"
  },
  {
    "category": "Air pods",
    "name": "BT043",
    "price": 15,
    "discountedPrice": 20,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796062833/lpj0pbl6qw42kwytrabj.jpg"
  },
  {
    "category": "Air pods",
    "name": "BT056",
    "price": 0,
    "discountedPrice": 20,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796062816/acbagvcqzljhewpw3ioi.jpg"
  },
  {
    "category": "Air pods",
    "name": "BT016",
    "price": 0,
    "discountedPrice": 20,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796062810/h53pmdkqpfkzzstmrw97.jpg"
  },
  {
    "category": "Air pods",
    "name": "BT030",
    "price": 15,
    "discountedPrice": 20,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796062804/nyieltaojpbxg2gfi1zw.png"
  },
  {
    "category": "Air pods",
    "name": "BT011",
    "price": 20,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796062797/ic2cd4utwawgpilw70yx.jpg"
  },
  {
    "category": "Air pods",
    "name": "BT021",
    "price": 15,
    "discountedPrice": 20,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796062690/iacnlinfvlpvw1rreoou.jpg"
  },
  {
    "category": "Air pods",
    "name": "BT020",
    "price": 15,
    "discountedPrice": 20,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796062609/ykynqud5fh6nscidl6vn.jpg"
  }
];

window.categories = categories;
window.products = products;