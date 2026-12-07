const categories = [
  {
    "name": "diverse",
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796668456/wwjpsfsuubjyfrpdbebo.jpg"
  },
  {
    "name": "Wireless charger",
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796668450/i4yzgiyyn90m9lefe0au.jpg"
  },
  {
    "name": "Headphones",
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796668198/mnktiql1hchw2donla1z.jpg"
  },
  {
    "name": "Adapter",
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796668192/h8n9lx0fzn78mrzjb1u6.jpg"
  },
  {
    "name": "Cable",
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796665161/iu5d8yyjjxl3qo15r3ks.jpg"
  },
  {
    "name": "STABILIZER",
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796665156/coercte71rrsbzil38a2.jpg"
  },
  {
    "name": "MIC",
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796665129/udi6cynyqaupadvrxdxf.jpg"
  },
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
    "category": "Earphone",
    "name": "VD EAR031",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673789/shrrhewtt5c3cvr4od4g.jpg"
  },
  {
    "category": "power bank",
    "name": "VD PB041",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673789/kxmti4yzecbljwaqjfdv.png"
  },
  {
    "category": "Air pods",
    "name": "VD BT063",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673788/cs5uqnwdt2sy7rlenzwo.jpg"
  },
  {
    "category": "power bank",
    "name": "VD PB060",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673788/qfz6rkxazvaaunz49asj.jpg"
  },
  {
    "category": "power bank",
    "name": "VD PB062",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673787/hmtbgziivrpxwq4z0xlj.jpg"
  },
  {
    "category": "Earphone",
    "name": "VD EAR032",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673786/ozkakte1sku2jd8e8zig.jpg"
  },
  {
    "category": "power bank",
    "name": "VD PB061",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673785/xd89an79mfmdbwohon9g.jpg"
  },
  {
    "category": "Holder",
    "name": "VD HD076",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673785/wsu2ptymfaqgallsallr.jpg"
  },
  {
    "category": "power bank",
    "name": "VD PB063",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673784/s0ow49ywyusf5d3oceyl.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DC20CL",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673761/sy7mutijk1lytza9ny7q.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DC19CC",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673760/m8ia0ml6ao0ia9vowfgm.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DC22CC",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673759/jyimi1sfmxvjlts63pye.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DC20M",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673759/xxvowqf6hlvy0bnllxdj.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DC19L",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673758/bmuh0xzdifjxoibt0hyn.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DC20L",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673758/fxwf3dmzsuqf9atycugn.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DC20CC",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673757/msd3xdoitrnegrhooxfe.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DC19C",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673756/e2s8mgty8gxerset72it.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DC20C",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673755/xwd5y27td9cwdb3bvhrk.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DC19CL",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673755/erorazitlvvieg4fgvpr.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCY04",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673669/kwmr2jz20nomacfyjfnq.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCX02",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673668/at6cfgwxeainqkiqici2.png"
  },
  {
    "category": "Cable",
    "name": "VD DCM05 3M",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673667/phpjrcw6txlq62qveg4u.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCM04 3M",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673667/quvafqlzmibu1g72luid.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCX05",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673666/zrjmef1sqlleimhqavwi.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCM03 3M",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673665/eugbs0wpmbnu3ybjrpqd.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCM02 3M",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673665/ed456oq6qb1ogubdj4uk.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCW03",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673663/vm61oe8swk9slnepciac.png"
  },
  {
    "category": "Cable",
    "name": "VD DCM01 1M",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673663/rrjio0uwplrcdrubkrxp.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCQ05",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673662/krmeqhazwsvbdsxeubgd.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCZ05",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673662/jtfzajqjrjxiolpuo6or.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCQ02",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673661/valsmytekcqx5xdiwpew.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCZ02",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673660/q87vowackces4oegniy0.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCM05 2M",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673660/jltrrwieditpr80mjize.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCA06",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673659/yllb6dbsjf4g8krz5yor.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCY03",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673658/ti2bwmizvmgj5risobrj.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCM04 2M",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673658/oepwze6lqemvr9xfroq1.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCX04",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673657/w0pb94qozmvcnd64n8ee.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCW05",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673656/ji9u8rm5bkjof3i9bqwx.png"
  },
  {
    "category": "Cable",
    "name": "VD DCM02 2M",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673656/n9atlh1xek9mydu4rw3n.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCM03 2M",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673655/gtnamyq9xjynscbt1onn.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCW02",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673654/lsy7peig228wb5fexpb6.png"
  },
  {
    "category": "Cable",
    "name": "VD DCQ04",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673653/jtzo3rqruuvcb9cgiwc8.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCB02",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673652/qc33409zazucsmkaxfn3.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCQ01",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673651/si2waa977x5dj7xz4wbm.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCZ04",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673650/pqephcpihzrx2nynfyio.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCA05",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673650/rvwdteshyo9fxvvjha0x.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCY05",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673649/swdxs65moe3yrsq8sxei.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCM05 1M",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673648/osmevoymdc3loxq6vw6e.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCM03 1M",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673647/ggwn9d9mt0iugks8eakh.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCB01",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673647/rdjdexjo8zji5fefcdrf.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCY02",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673646/msyzejilairt4hbhqlnj.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCM04 1M",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673645/zqaphstdifdrbmgzabb1.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCX03",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673644/qwuz1qnbonwnqv6wjdm9.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCS03",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673643/g5spdjx09lecpmdwjgt7.png"
  },
  {
    "category": "Cable",
    "name": "VD DCZ03",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673641/ratsszls3dipe6evpr2y.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCQ03",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673640/osejhziultwa2dcfxv49.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCW04",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673639/gxuspqnf1utuyb4kldm6.png"
  },
  {
    "category": "Cable",
    "name": "VD DCM02 1M",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673638/ezxpjdigvqzpbx5b1vc0.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCA04",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673637/bjijmcirvwbjrkqb7gib.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DC27CC",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673559/rxnvrir7lkbfltghwfpm.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DC25CC",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673558/wn7bmh7ekk1c2wblog3y.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DC24CC",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673557/glqjuk9jxcvggmhldlkt.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DC01C",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673557/udjbawhmclgdrakias6m.png"
  },
  {
    "category": "Cable",
    "name": "VD DC12CC",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673555/jvua3tpwzordlalnio8v.png"
  },
  {
    "category": "Cable",
    "name": "VD DC11CC",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673555/viztu4tjb6utdsqoskuk.png"
  },
  {
    "category": "Cable",
    "name": "VD DC26CC",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673554/hh8xnld8miikyknrqol1.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DC11CL",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673553/ydda9urnjzsv09o1rjud.png"
  },
  {
    "category": "Cable",
    "name": "VD DC28CC",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673551/cijqj6dunbnubt1wvfxb.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DC24CL",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673549/mfl1egodwkknyzo5z8dn.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DC12CL",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673546/ylgjix04jsewzbbh5yty.png"
  },
  {
    "category": "Cable",
    "name": "VD DC01CC",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796673543/x7l1kyraj83lhvt0nvtr.png"
  },
  {
    "category": "power bank",
    "name": "VD PB041",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672974/tzxtmwd2og9srwrc0dsn.png"
  },
  {
    "category": "Earphone",
    "name": "VD EAR031",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672974/ayllt74indo1swryoy42.jpg"
  },
  {
    "category": "power bank",
    "name": "VD PB060",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672973/gkadomh1evkmmgfs26kf.jpg"
  },
  {
    "category": "Air pods",
    "name": "VD BT063",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672972/jhc3dqn4tzvw5pqrie8r.jpg"
  },
  {
    "category": "Holder",
    "name": "VD HD076",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672971/si9iaiylaioexodgzx4p.jpg"
  },
  {
    "category": "power bank",
    "name": "VD PB061",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672971/elkues655bwat0bglhof.jpg"
  },
  {
    "category": "Earphone",
    "name": "VD EAR032",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672970/s0jzfksigh2n3xt5oqbs.jpg"
  },
  {
    "category": "power bank",
    "name": "VD PB063",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672969/cw8he2gh5gezcx9esvyw.jpg"
  },
  {
    "category": "power bank",
    "name": "VD PB062",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672969/efzzxc6bb8gv4xj0fgnr.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCM04 3M",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672926/r8aifsv0o58nda4twwkx.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCM05 3M",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672926/bvrbjrixco4ymotetiml.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCX05",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672925/mcrmd5dqdwdlxypb8uql.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCM03 3M",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672925/whkola8uuvvcqonegzdm.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DC22CC",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672924/mjrljyosnquuflagvhpm.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCM02 3M",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672923/m7rnqqazq7aqosfp0k3q.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCX02",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672922/egcj9gn5iorernnfqswi.png"
  },
  {
    "category": "Cable",
    "name": "VD DCW03",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672921/k8g7y6jaajftvqzgsg2n.png"
  },
  {
    "category": "Cable",
    "name": "VD DC20CC",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672920/eixad3ajabgify223zcu.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCM01 1M",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672920/qf3xwcz4upibewyl1ea2.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCQ05",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672919/k0xbiegyedqtqr1nbbz1.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCQ02",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672918/sg0b8cykfkbabtibsmqt.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCA06",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672917/ce0mzrpogp44egci2oz2.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DC19C",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672916/z9koe71zclrr0slmyozn.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DC19CL",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672915/xxiszker5ewsqchfq0uf.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCM04 2M",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672914/lt32xy30k9y6nzy1h4g7.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCM05 2M",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672914/fds9ydozzspr156liquv.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCM03 2M",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672913/nl0e5fnffyjht6ub9dvk.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCX04",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672912/rhz2pfqaygrl69ysw33f.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCW05",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672912/xyr278kgbrirzcwencjq.png"
  },
  {
    "category": "Cable",
    "name": "VD DC20C",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672911/ksn4vhmzj9f0ejhng8mv.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCM02 2M",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672910/bkdmumeazdoahb0cchoa.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DC20L",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672909/weukzxotdhbynhfq1lgi.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCB02",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672908/ew68d3qhgsbbatftync7.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCW02",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672907/e1vjrmvv9wsi3x5a9sda.png"
  },
  {
    "category": "Cable",
    "name": "VD DCQ04",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672906/vwccnnbgov8jctqytnsn.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DC19CC",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672906/jit8gafsk5zhrphmkzp2.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCM05 1M",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672905/oojd8rar6nam4fojxtyg.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCA05",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672904/mtkspk7khh3v7vgk0hrd.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCX03",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672903/fw7k0oekrr5gx3jkulbn.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCQ01",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672903/szhgxkyuyymaqdjaqihp.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCM04 1M",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672902/vqshzb7ilb4akppdnfng.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCW04",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672901/sswtxophc2i8v2dvqwlk.png"
  },
  {
    "category": "Cable",
    "name": "VD DC20CL",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672900/xtru0nojsmq1kevrnzsc.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCM03 1M",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672900/bsvzahfaoqqec0yrp0do.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCM02 1M",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672899/swnc7gppfnaepmrid1mw.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCQ03",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672898/tjao8y1iq1uodqirciqp.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DC20M",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672898/g9avc3qx4ttztauvrehy.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCS03",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672897/slzybtxogpii0hcr6w28.png"
  },
  {
    "category": "Cable",
    "name": "VD DCB01",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672896/cllebjgnzlik5eq53rf9.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DC19L",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672895/g1a0vhq1x7m1s8ipcx5r.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCA04",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672894/bj2puluzwzxxjfumzkmz.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DC28CC",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672833/ebui1y50zeag7iyuxuv9.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DC26CC",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672833/tl2fzm32jkchs6sydqo4.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DC25CC",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672832/exrybtzwlnq9e2kcdxuo.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DC27CC",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672831/aunhgcxpxovpwqnccxro.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DC24CC",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672830/gattfsjzd1a1fv7az58u.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DC24CL",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672830/a8jz35pcth5tl1qypmyx.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DC12CC",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672829/doqu6kih0acttnzbrtku.png"
  },
  {
    "category": "Cable",
    "name": "VD DC12CL",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672828/ookancgs3pxeqikyfh6f.png"
  },
  {
    "category": "Cable",
    "name": "VD DC11CL",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672828/eken0pieer9olidsikqd.png"
  },
  {
    "category": "Cable",
    "name": "VD DC11CC",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672827/zlxca0hrfiks8oqkiny7.png"
  },
  {
    "category": "Cable",
    "name": "VD DC01C",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672826/k2reo49fxahabmedpds4.png"
  },
  {
    "category": "Cable",
    "name": "VD DC01CC",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672825/rnmgpbdbff0qeevozzmm.png"
  },
  {
    "category": "Cable",
    "name": "VD DCZ05",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672824/kivmwjnctun0b8mffjjg.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCZ04",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672823/zo1kcwosifakgjvc41oi.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCZ03",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672822/ctisnlnk65rzix6pqxeu.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCY02",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672821/bdzw7w0fywjeokqopveb.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCY05",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672821/esj7mogsk9gpekhzynjq.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCY03",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672820/oz3eeq9enug8ma3hvw4r.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCY04",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672819/zqjeugtfdowdxnv57xaz.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCZ02",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796672818/xztk6vxvfmqfdwmbohik.jpg"
  },
  {
    "category": "power bank",
    "name": "VD PB081",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796671032/uatccb4qc8u05gkovems.jpg"
  },
  {
    "category": "power bank",
    "name": "VD PB024",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796671032/ud0ilpgndscelcegbuii.jpg"
  },
  {
    "category": "power bank",
    "name": "VD PB031",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796671031/wxol4uktf2pcnbafzs0k.jpg"
  },
  {
    "category": "power bank",
    "name": "VD PB049",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796671030/u2vx6xobbprfvbzxvmht.png"
  },
  {
    "category": "power bank",
    "name": "VD PB057",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796671030/c8utfxe66y3vz2fvyqan.png"
  },
  {
    "category": "power bank",
    "name": "VD PB066",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796671029/a5pczfs9qgaguiui0all.jpg"
  },
  {
    "category": "power bank",
    "name": "VD PB080",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796671028/dc9j4smltdoeodfc2xn0.jpg"
  },
  {
    "category": "power bank",
    "name": "VD PB070",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796671027/ggjcdqd8pse07w2xqsmn.jpg"
  },
  {
    "category": "power bank",
    "name": "VD PB028",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796671026/ips8fiboe4qfvu5r64th.jpg"
  },
  {
    "category": "power bank",
    "name": "VD PB082",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796671026/ax20nxqqhi35amdkppmh.jpg"
  },
  {
    "category": "Holder",
    "name": "VD HD062",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670981/ab9lgyujepsyeg7hdt8r.jpg"
  },
  {
    "category": "Holder",
    "name": "VD HD060",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670980/mn1vqrlt5bworapy4ekc.jpg"
  },
  {
    "category": "Holder",
    "name": "VD HD056",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670979/hltvuoe8tqbelrctqyk2.png"
  },
  {
    "category": "Holder",
    "name": "VD HD053",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670979/nbzy9nf1m6vzj7xmqkov.jpg"
  },
  {
    "category": "Holder",
    "name": "VD HD050",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670978/itjpyjor0mteotw7fz6x.png"
  },
  {
    "category": "Holder",
    "name": "VD HD045",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670977/mngxkcqsonhhkvsyejue.png"
  },
  {
    "category": "Holder",
    "name": "VD HD049",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670976/opb91hvdyei1iuh7rcun.png"
  },
  {
    "category": "Holder",
    "name": "VD HD048",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670976/qplp9o1evaknczuti15l.png"
  },
  {
    "category": "Holder",
    "name": "VD HD040",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670975/lear5imfbmzf9sxcn29s.jpg"
  },
  {
    "category": "Holder",
    "name": "VD HD039",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670974/sbg4ks4vtjtxqguiwg47.jpg"
  },
  {
    "category": "Holder",
    "name": "VD HD038",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670974/sfi5cyapurua9shoeqpi.jpg"
  },
  {
    "category": "Holder",
    "name": "VD HD037",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670973/jzbtlelxyfxkekfjvhmh.jpg"
  },
  {
    "category": "Holder",
    "name": "VD HD036",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670972/wytd1eslqo1qcnsdkgxv.jpg"
  },
  {
    "category": "Holder",
    "name": "VD HD031",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670972/ijmrxmx5hi9injqcquqm.jpg"
  },
  {
    "category": "Holder",
    "name": "VD HD027",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670971/ve6fviyohjntieyossgz.jpg"
  },
  {
    "category": "Holder",
    "name": "VD HD073",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670971/rvsxj1tf4vvqinqd5ogz.jpg"
  },
  {
    "category": "Holder",
    "name": "VD HD019",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670970/s7tm8vawbkun0mzab3gc.jpg"
  },
  {
    "category": "Holder",
    "name": "VD HD030",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670969/wcfaefitmna6zdak4c45.jpg"
  },
  {
    "category": "Holder",
    "name": "VD HD072",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670969/pujgxzonh50hagffmek4.jpg"
  },
  {
    "category": "Holder",
    "name": "VD HD004",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670968/ecmhk9etdewhkifv2x9a.jpg"
  },
  {
    "category": "Holder",
    "name": "VD HD067",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670968/stwboohoytma8ozu9jfs.jpg"
  },
  {
    "category": "Holder",
    "name": "VD HD068",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670967/v1vhbjbw0ciacjz0i8on.jpg"
  },
  {
    "category": "Holder",
    "name": "VD HD018",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670966/oplwktl95zav75dqj0ll.jpg"
  },
  {
    "category": "Holder",
    "name": "VD HD005",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670966/twx9xl8q4emmhxafo86n.jpg"
  },
  {
    "category": "Holder",
    "name": "VD HD066",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670965/jgezvuxzgq80f98ucsra.jpg"
  },
  {
    "category": "Air pods",
    "name": "VD BT069",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670922/utlanx1okcatdgkqq5yn.jpg"
  },
  {
    "category": "Air pods",
    "name": "VD BT054",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670921/ly1lbmumdkpne0sktlfq.jpg"
  },
  {
    "category": "Air pods",
    "name": "VD BT065",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670920/b6jzh4xjrkflkwk3qgjm.jpg"
  },
  {
    "category": "Earphone",
    "name": "VD EAR018",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670888/wbamwsghwhs4q4hyj5xu.png"
  },
  {
    "category": "Earphone",
    "name": "VD EAR015",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670888/e52gbyd3p4rhqalocp42.jpg"
  },
  {
    "category": "Earphone",
    "name": "VD EAR014",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670887/v89cylgiwbboyzno8gb3.jpg"
  },
  {
    "category": "Earphone",
    "name": "VD EAR016",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670886/kourzejbrtsutw7qmiks.jpg"
  },
  {
    "category": "Earphone",
    "name": "VD EAR012",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670886/ajfxjrzczqecorbpcked.jpg"
  },
  {
    "category": "Earphone",
    "name": "VD EAR013",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670885/mnmhtpyqt0ljepdamh0n.jpg"
  },
  {
    "category": "Earphone",
    "name": "VD EAR009",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670884/bvu6b375itwgwi9yfdcy.jpg"
  },
  {
    "category": "Wireless charger",
    "name": "VD WLC013",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670884/devbmfiqi8v5kki8molb.jpg"
  },
  {
    "category": "Earphone",
    "name": "VD EAR011",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670883/txgnkntvxah7590obadu.jpg"
  },
  {
    "category": "Earphone",
    "name": "VD EAR010",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670883/aiaxdxhsjwrvhus1rhss.jpg"
  },
  {
    "category": "Earphone",
    "name": "VD EAR008",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670882/wn5rnemkdo6p3jcquooa.jpg"
  },
  {
    "category": "Earphone",
    "name": "VD EAR035",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670880/mbhgigxfoe5dpnq24wjx.jpg"
  },
  {
    "category": "Earphone",
    "name": "VD EAR036",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670880/unwxbnfwixb6qirpwh1e.jpg"
  },
  {
    "category": "Earphone",
    "name": "VD EAR026",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670879/qvugqyj4pkjffny4xgz1.jpg"
  },
  {
    "category": "Earphone",
    "name": "VD EAR034",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670879/ogddkfhyughupd1jjmc9.jpg"
  },
  {
    "category": "Earphone",
    "name": "VD EAR005",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670878/zdafk7hezssqqem8wsu3.jpg"
  },
  {
    "category": "Earphone",
    "name": "VD EAR007",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670877/zcstz3qf6vilsonrfut4.jpg"
  },
  {
    "category": "Earphone",
    "name": "VD EAR030",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670877/kgameiyj7lrldohmstcv.jpg"
  },
  {
    "category": "Earphone",
    "name": "VD EAR001",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670876/vn8khfmvgzgjzqkbct4m.jpg"
  },
  {
    "category": "Earphone",
    "name": "VD EAR028",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670875/e0qtqsfm0wfjdygaduvw.jpg"
  },
  {
    "category": "Earphone",
    "name": "VD EAR022",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670875/g3zb2jg23xdru5yjrn0w.png"
  },
  {
    "category": "Earphone",
    "name": "VD EAR021",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670874/jbjpqnhjrqhy4wknlxge.png"
  },
  {
    "category": "Earphone",
    "name": "VD EAR024",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670873/kjc7mtnw2dlzksoejplg.png"
  },
  {
    "category": "Earphone",
    "name": "VD EAR023",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670872/kv5ahntximq6ifelkclw.png"
  },
  {
    "category": "Earphone",
    "name": "VD EAR020",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670872/yi0dymsrjmpcnrrycmaw.png"
  },
  {
    "category": "Earphone",
    "name": "VD EAR019",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670871/pnlowucpfgxcgvlzrhzz.png"
  },
  {
    "category": "Car charger",
    "name": "VD CC010",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670842/yb7m1u00egvidujkqz5u.jpg"
  },
  {
    "category": "Car charger",
    "name": "VD CC009",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670841/dyebxscraxtud2wfdlj5.jpg"
  },
  {
    "category": "Car charger",
    "name": "VD CC008",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670840/r4mnkvqljilzxbukfah2.jpg"
  },
  {
    "category": "Car charger",
    "name": "VD CC001",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670838/tysgzsyu0pc9dpayjkaz.jpg"
  },
  {
    "category": "Car charger",
    "name": "VD CC007",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670838/vduzr4astluvwtdkjpev.jpg"
  },
  {
    "category": "Car charger",
    "name": "VD CC005",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670837/u4lhtdrebpx25hv8d0p8.jpg"
  },
  {
    "category": "Car charger",
    "name": "VD CC002",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670836/kiv2kztx37mtjzgjxmhp.jpg"
  },
  {
    "category": "Car charger",
    "name": "VD CC028",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670836/ewpuxkghot2tnquaeijp.jpg"
  },
  {
    "category": "Car charger",
    "name": "VD CC027",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670835/r0xeu9knaggjibhd6gq3.jpg"
  },
  {
    "category": "Car charger",
    "name": "VD CC026",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670834/zncyqis1n0kdr4jczl3x.jpg"
  },
  {
    "category": "Car charger",
    "name": "VD CC021",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670833/wxkl7vkvxbxox5ptpuev.jpg"
  },
  {
    "category": "Car charger",
    "name": "VD CC024",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670833/ur56v2foxlmmxxv68piu.jpg"
  },
  {
    "category": "Car charger",
    "name": "VD CC016",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670832/d5qztxtkavvjraf60hhr.jpg"
  },
  {
    "category": "Car charger",
    "name": "VD CC015",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670831/qyhapkhx5pgywjs6ttfm.jpg"
  },
  {
    "category": "Car charger",
    "name": "VD CC023",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670831/kdznr1z9gpopnkgouos2.jpg"
  },
  {
    "category": "Car charger",
    "name": "VD CC017",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670830/uma3kdqvvsztyz4nyhdh.jpg"
  },
  {
    "category": "Car charger",
    "name": "VD CC014",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670829/ncop8pm9nd8y7xzgcjqe.jpg"
  },
  {
    "category": "Car charger",
    "name": "VD CC011",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796670829/i6ez0o7jpgddhip5kdep.jpg"
  },
  {
    "category": "Wireless charger",
    "name": "VD WLC005",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796668581/qf3n2tnhpajjfltkoh1s.jpg"
  },
  {
    "category": "Wireless charger",
    "name": "VD WLC008",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796668580/kvv4xbsyscdadeltqw4r.jpg"
  },
  {
    "category": "Wireless charger",
    "name": "VD WLC015",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796668580/hhgbwbr6ziez1avbpx8f.jpg"
  },
  {
    "category": "diverse",
    "name": "VD FAN007",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796668551/g6ujdylmbqoemxiikbq2.jpg"
  },
  {
    "category": "diverse",
    "name": "VD TAG001有条码",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796668550/zcctrl1cqddmvohvxzcz.jpg"
  },
  {
    "category": "diverse",
    "name": "VD FAN003",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796668549/zfvyi5jwl2dv9iqmposv.jpg"
  },
  {
    "category": "diverse",
    "name": "VD TAG010",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796668548/vhvszg5nvrgzemo5r77p.jpg"
  },
  {
    "category": "diverse",
    "name": "VD FAN002",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796668547/l8gmhcra1ladwawugtid.jpg"
  },
  {
    "category": "diverse",
    "name": "VD TAG011",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796668547/h2djdw7de7yknuq8ok5r.jpg"
  },
  {
    "category": "Adapter",
    "name": "VD ADP051 1.5M",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796668355/lltf3prn42uo3rndtci3.jpg"
  },
  {
    "category": "Adapter",
    "name": "VD OTG004",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796668354/aeal1kfs5puxd4wdnqpg.jpg"
  },
  {
    "category": "Adapter",
    "name": "VD ADP054",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796668353/lfwrxjubw7zzmg1mmio2.jpg"
  },
  {
    "category": "Adapter",
    "name": "VD ADP055",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796668352/wdhqh4mukbqskc4vlffy.jpg"
  },
  {
    "category": "Adapter",
    "name": "VD ADP052",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796668352/mdmoqc7tardqemcxisgo.jpg"
  },
  {
    "category": "Adapter",
    "name": "VD ADP051 5M",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796668351/ol6oz6shayqc1c2o4p4h.jpg"
  },
  {
    "category": "Adapter",
    "name": "VD ADP051 3M",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796668350/ah4k8fztidbtbiy0wmzk.jpg"
  },
  {
    "category": "Adapter",
    "name": "VD ADP050",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796668349/l0ax23bpkziuxafjx5e3.jpg"
  },
  {
    "category": "Adapter",
    "name": "VD ADP053",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796668349/cg1bu2ussdpvwjf1d7pk.jpg"
  },
  {
    "category": "Headphones",
    "name": "VD HP014",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796668296/efuv1dn1ocau7zcmpvq5.jpg"
  },
  {
    "category": "Headphones",
    "name": "VD HP003",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796668295/l7wgxdmi2iev59uw3sho.jpg"
  },
  {
    "category": "Headphones",
    "name": "VD HP010",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796668294/g54htpe3gzlm78ldnsxf.jpg"
  },
  {
    "category": "Headphones",
    "name": "VD HP016",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796668293/brm43zogikgfbdmuakl7.jpg"
  },
  {
    "category": "Headphones",
    "name": "VD HP017",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796668292/axagtkpyn4yoncypxuf7.jpg"
  },
  {
    "category": "Headphones",
    "name": "VD HP005",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796668291/nhbdaeu8htkwylm0veay.jpg"
  },
  {
    "category": "Headphones",
    "name": "VD HP001",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796668291/lwy9ycoxqk30cxfhyrsw.jpg"
  },
  {
    "category": "Headphones",
    "name": "VD HP002",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796668290/abtsyndfbucriez3dmrm.jpg"
  },
  {
    "category": "Headphones",
    "name": "VD HP018",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796668289/tgntangopibd4bjajjdv.jpg"
  },
  {
    "category": "STABILIZER",
    "name": "VD SS02",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796668043/ok7vg3gjwsxycdiouwyl.jpg"
  },
  {
    "category": "STABILIZER",
    "name": "VD SS04",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796668042/x5iczw9gu2hhk2h575yx.png"
  },
  {
    "category": "STABILIZER",
    "name": "VD SS06",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796668041/otyb7j5mljaqhul0tem5.png"
  },
  {
    "category": "STABILIZER",
    "name": "VD SS08",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796668041/ecrtisfjfgalrzash3l7.png"
  },
  {
    "category": "STABILIZER",
    "name": "VD SS05",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796668040/xneacvjxekgcuoupufwh.png"
  },
  {
    "category": "STABILIZER",
    "name": "VD SS03",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796668039/uaon6sibuc4witdmfszn.jpg"
  },
  {
    "category": "STABILIZER",
    "name": "VD SS01",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796668039/slq0fgccd850mzk0n5c2.jpg"
  },
  {
    "category": "STABILIZER",
    "name": "VD SS09",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796668037/gdfnpopoemxvhpuh4ljm.png"
  },
  {
    "category": "STABILIZER",
    "name": "VD SS07",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796668036/ouy4pjsl1cptwaeyozsp.png"
  },
  {
    "category": "STABILIZER",
    "name": "VD SS10",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796668035/e0j6wbyb7v61by7nzw6x.png"
  },
  {
    "category": "MIC",
    "name": "VD MIC030",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796667358/zb0mdpdiclld1jljlmif.jpg"
  },
  {
    "category": "MIC",
    "name": "VD MIC015 2",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796667357/qpyvujqdfcfmv7iwmvgg.png"
  },
  {
    "category": "MIC",
    "name": "VD MIC002",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796667355/wlkdgphsqahn0vtxpgnc.png"
  },
  {
    "category": "MIC",
    "name": "VD MIC009",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796667354/pxmr3shz4b4t3byeokoc.jpg"
  },
  {
    "category": "MIC",
    "name": "VD MIC024(3)",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796667353/ckivusz0e7u89xc3ahmm.jpg"
  },
  {
    "category": "MIC",
    "name": "VD MIC04",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796667352/f8goy4ckyxtkqzgdjnpg.png"
  },
  {
    "category": "MIC",
    "name": "VD MIC019",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796667351/vwttjpbqpozukohbftlu.png"
  },
  {
    "category": "MIC",
    "name": "VD MIC008",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796667350/pwiwxhersyzmaogvmaxr.jpg"
  },
  {
    "category": "MIC",
    "name": "VD MIC005",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796667349/tkaqv6twcxsuw2yzzrps.png"
  },
  {
    "category": "MIC",
    "name": "VD MIC001",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796667346/ypaypktvgagamjfh5p7o.jpg"
  },
  {
    "category": "MIC",
    "name": "VD MIC006",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796667344/yvmwz5walzkwsor1aybk.png"
  },
  {
    "category": "MIC",
    "name": "VD MIC026",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796667343/tj1dth6uzwwlgsazznp0.jpg"
  },
  {
    "category": "MIC",
    "name": "VD MIC007",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796667342/cgewmv5tdaktv0o8dfhv.jpg"
  },
  {
    "category": "MIC",
    "name": "VD MIC016",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796667341/pfv7eqhfh1lja1xja7h9.png"
  },
  {
    "category": "MIC",
    "name": "VD MIC017",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796667340/n0raazziicdengmjqgtu.png"
  },
  {
    "category": "MIC",
    "name": "VD MIC018",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796667340/hbxcydujaxdub85g0vci.png"
  },
  {
    "category": "MIC",
    "name": "VD MIC022(3)",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796667339/tftvtad5j109zuj95cup.jpg"
  },
  {
    "category": "MIC",
    "name": "VD MIC003",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796667336/awtok91woup7wwh4uw8s.png"
  },
  {
    "category": "MIC",
    "name": "VD MIC020(3)",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796667334/n39kgghzzflk48ce1pd9.jpg"
  },
  {
    "category": "MIC",
    "name": "VD MIC015",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796665314/rtv5triaa5lm0voipuep.png"
  },
  {
    "category": "STABILIZER",
    "name": "VD SS11",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796665287/b9hskostol0dxaz6lz8m.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCS01",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796665249/yqrxtmwx326bzkmlb2gu.png"
  },
  {
    "category": "Cable",
    "name": "VD DCA10",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796665248/o1b9rmcrp4sqbikqwl7g.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCJ04",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796665247/guv7lxuzt0zhzavhfhbn.jpg"
  },
  {
    "category": "Cable",
    "name": "VD DCA08",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796665247/ge1g35ufyiy5pdaqoula.jpg"
  },
  {
    "category": "Holder",
    "name": "VD HD042",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796664949/ojo5i1bjoh3b4altexvf.jpg"
  },
  {
    "category": "Holder",
    "name": "VD HD031",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796664948/o80kuls1rkdpdcfmnyeu.jpg"
  },
  {
    "category": "Holder",
    "name": "VD HD004",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796664948/v2iql5hktyorzdyxckpq.jpg"
  },
  {
    "category": "Holder",
    "name": "VD HD009",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796664947/v9mitvlf0vjcmlhmwsms.jpg"
  },
  {
    "category": "Holder",
    "name": "VD HD019",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796664946/kbkntekkb1ixzm3wri4q.jpg"
  },
  {
    "category": "Car charger",
    "name": "VD CC020",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796664864/xawjvffwgnuxszp3iv8v.jpg"
  },
  {
    "category": "Car charger",
    "name": "VD CC029",
    "price": null,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796664863/pqqfpmipu4k3hgii6lml.jpg"
  },
  {
    "category": "Storage",
    "name": "USB 3.2 (A) 8GB",
    "price": 0,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796069916/oopta0u3iteoely6wyzo.jpg"
  },
  {
    "category": "Storage",
    "name": "USB 3.2 (A) 16GB",
    "price": 0,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796069910/p6xthma5jtllxtqpmtq5.jpg"
  },
  {
    "category": "Storage",
    "name": "USB 3.2 (A) 32GB",
    "price": 0,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796069904/r6bc5hdfmaifs4e44bup.jpg"
  },
  {
    "category": "Storage",
    "name": "USB 3.2 (A) 64GB",
    "price": 0,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796069898/tn4dplhlnm9fmb7dfxzv.jpg"
  },
  {
    "category": "Storage",
    "name": "USB 3.2 (A) 128GB",
    "price": 0,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796069892/qjvztzgyc1lmxcmxi3p1.jpg"
  },
  {
    "category": "Storage",
    "name": "USB 3.2 (A) 256GB",
    "price": 0,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796069887/xtl4j2pwxsjufkfbsotv.jpg"
  },
  {
    "category": "Storage",
    "name": "USB 3.2 (A+C) 16GB",
    "price": 0,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796069833/omffwyyis9wt7uupp1z1.jpg"
  },
  {
    "category": "Storage",
    "name": "USB 3.2 (A+C) 32GB",
    "price": 0,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796069804/fokom1algujhwfsbwlka.jpg"
  },
  {
    "category": "Storage",
    "name": "USB 3.2 (A+C) 64GB",
    "price": 0,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796069799/tvdv6avfgeot4jhpaolw.jpg"
  },
  {
    "category": "Storage",
    "name": "USB 3.2 (A+C) 128GB",
    "price": 0,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796069794/dvzorkg1ms8gfv6cuk3l.jpg"
  },
  {
    "category": "Storage",
    "name": "USB 3.2 (A+C) 256GB",
    "price": 0,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796069788/rxtkz2jjvz6zdcmafgkk.jpg"
  },
  {
    "category": "Storage",
    "name": "USB 3.2 (C) 16GB",
    "price": 0,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796069782/ws0twpu9oqifqsukjkql.jpg"
  },
  {
    "category": "Storage",
    "name": "USB 3.2 (C) 32GB",
    "price": 0,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796069778/lqzwz4mq1fsudkdlp2hv.jpg"
  },
  {
    "category": "Storage",
    "name": "USB 3.2 (C) 64GB",
    "price": 0,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796069774/tkyheeciejeauohnkeav.jpg"
  },
  {
    "category": "Storage",
    "name": "USB 3.2 (C) 128GB",
    "price": 0,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796069770/wibdk08rtknokyotdi2j.jpg"
  },
  {
    "category": "Storage",
    "name": "USB 3.2 (C) 256GB",
    "price": 0,
    "discountedPrice": null,
    "image": "https://res.cloudinary.com/dmyrt4caj/image/upload/v1796069767/kmshf28xh5ohk0za7cdr.jpg"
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