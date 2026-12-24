// Run from the target repository root with Node 24. Read-only.
import fs from 'node:fs'
import {createHash} from 'node:crypto'
const expected={
 "check.mjs": "ca940e788af36f879e71492a2939b584199acf897575c31422c65e0755b72cdd",
 "preview.mjs": "42d38901fad922e398bd52b5f0936eff3808ab864d0a6fdf077b858142850f6b",
 "public/av-rfp.docx": "5f043e180f116ee748adbb89aa768ce338af254ce15d0eebcec809f070c44bcd",
 "public/favicon.ico": null,
 "public/search.js": "6a38896f446d9e73c9938bbd97faaea114d77aa2907317052c601ac323f963fd",
 "public/video-lab.js": "a94de3c1155b47fb38a512a404427c4cefa7223d42fa25b65cdeec9d69bf7bf7",
 "public/visitor.js": null,
 "search-test.mjs": "256c8c8884d95724d3262435049366f46bcbb47a58a6abeadca174aeeac8cdc0",
 "src/guides/audio-mixers.md": "b39a86800a11f7a06aed6dbbf3f1c4eb94f82ce47d0b1ab736636a06af820f23",
 "src/guides/av-glossary.md": "d3a5a5cef9e963ab9205e274217443c12d51bed321dd338429549b6c5d3ddaaa",
 "src/guides/av-rfp.md": "cf83b533a83a154c39ac6a99ec3cf83fcbebb7db091da955e0086acf1c4b8c86",
 "src/guides/av-technician.md": "9c316b8c3433d1f093008418bded0cb12e621f60bb04a04cdcd677e879555e58",
 "src/guides/breakout-rooms.md": "257405ffff3e3c4463fd9cdef6e7ea27b4015e0ab854cfd2bbc24c70ecce76a0",
 "src/guides/color-temperature.md": "72fd7f1cc588a53b0e5c5801edb22c732e74ccc9ff315eb22e7fc35cd1f7e156",
 "src/guides/compare-av-quotes.md": "df9190a54e86f58424f89efe548ef39a312d030b9453d70523451d5b47171a3c",
 "src/guides/conference-av-equipment-checklist.md": "4487ad3d2428d0fbcc015f5f4b86c2d5eb49044156d86fa59e04e0bbe6e8b29d",
 "src/guides/conference-av.md": "96ffc8a8aecca8f572ced721487f8f0d28f28dd856ba495eca580ba53e562319",
 "src/guides/confidence-monitor.md": "4aafa0f0fbcad7bf2386b2e9aa828e5c7076841a39f27443ca223f562c1a9fcc",
 "src/guides/di-box.md": "17fd1f5b985f7bad3a149a7e0d78fdcc7ea7a2942393b252a921d1044542c69d",
 "src/guides/dmx-lighting.md": "9185be96a265bfae26c0a05e7522d97052f43bd9a5e1aa913ac7cf911e477ce1",
 "src/guides/event-av-cost.md": "97e0945d86a7ef9c4d427d7fef91f670bcc0fcc49da0ec68169ed21270f23fff",
 "src/guides/feedback.md": "ee7162bcd68d19f2b03c969c177f9ec64bd55ee58fc2b9913303fbd2987b395d",
 "src/guides/hdmi-vs-sdi.md": "db23ad9172b45f9b89c1d7df0bc3697e1964836152fa3b728f949ef452b2ab53",
 "src/guides/imag.md": "a294352541745ed61ab584908c06597230413479c14262a44e7d2dd0ec79ae25",
 "src/guides/in-house-av.md": "94069f8be60963a9105925cb2eae24afd65a20643b77ad21ec31b39983f6796e",
 "src/guides/led-pixel-pitch.md": "f60f9e540b18f7ab3bc509f88543c5aa4272a2059d66addd0d37dd97540d81d0",
 "src/guides/led-vs-projection.md": "a44494ad346ae5b9b6ec8cc9c140ce825e2afaa5cda7eaed24567a8945c309a6",
 "src/guides/microphone-choice.md": "d2f2bd42cda957277a65f8e2347ecb25bc21651c78cd9fc7265cd4048ae870df",
 "src/guides/pa-system.md": "fe83395dc23201232247153fb1ac2b60e9eaa59bca41707edbc187ad2a233466",
 "src/guides/projection-screen-size.md": "8ec6bb2c50ba8f06b656c8f30a4a58cfd45c7c1d31c9907d0068aa478a6994bf",
 "src/guides/run-of-show.md": "48773dcb4efc8905190ffdbcf3c0cbb1be62540e2446e1b1715887dc69953bdc",
 "src/guides/signal-flow.md": "a1b6420db30405ce0ebde7f757fc68bc464a4d5ab9d0e85290dc8ba9ad720c4c",
 "src/guides/slide-size.md": "dc224528bb2a4097764f8b5fa1d55c444b2be27c6ccd10a6510dfc2c6e00cb69",
 "src/guides/stage-lighting.md": "0baa41c28c829fba9df2dc4ceb4250ca50bef19cccd787a28171a038b9558af9",
 "src/guides/stage-plot.md": "da77fa3d24f29d3862d820ab8e0377b2eacd9793ad912efd05fcf2a9951a0c5c",
 "src/guides/uplighting.md": "16dbfd03796a7f6faeea116e2ff95e7d64da54842440c167818ec00392756a08",
 "src/guides/venue-walkthrough.md": "1bdc0558e93b9ccbea4fa49993da93c77e5478a927c76d237a6aeb982dc058df",
 "src/guides/what-is-av.md": "3f1b5f2aeb091d5b5369346aa7f77313ece3d782975fd2ba353c1e9fa84778f0",
 "src/lib/workshops.ts": null,
 "src/pages/[...path].astro": "a43557082368360b459ebc79e3a4ce40dda4b4838699f097fad9ae702ff1838f",
 "src/pages/search-index.json.ts": "fcf8be9aca2286a9cd60700a60454c33f8b14fa2d729469ac5092a0cea8cb6ad",
 "src/pages/style.css": "b5e95dc4c448a423351e76d99a798feca796614557f431f33042289965329001"
}
let count=0
for(const [name,hash] of Object.entries(expected)){
 const current=fs.existsSync(name)?createHash('sha256').update(fs.readFileSync(name).toString('latin1').replaceAll('\r\n','\n'),'latin1').digest('hex'):null
 if(current!==hash){console.log('Review before merging:',name);count++}
}
console.log(count?'Stop and compare flagged paths.':'All patch destinations match the saved baseline.')
process.exitCode=count?1:0
