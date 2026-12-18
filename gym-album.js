/* Local-only photo albums. The counter storage and transfer format are independent. */
(() => {
  const get = (suffix = "") => document.getElementById("gym-counter-album" + suffix);
  const dialog = get(), viewer = get("-view");
  const status = get("-status"), grid = get("-grid"), all = get("-all");
  let current = null, photos = [], selected = new Set(), urls = [], viewerUrl = "", viewed = 0;
  let busy = false, dbPromise, touchStart = null;
  const albumKey = (mode, name) => JSON.stringify([mode, name]);
  const openDB = () => {
    if (!dbPromise) dbPromise = new Promise((resolve, reject) => {
      if (!window.indexedDB) return reject(new Error("此瀏覽器不支援本機相簿。"));
      const request = indexedDB.open("geo-pulse-photo-album", 1);
      request.onupgradeneeded = () => {
        const store = request.result.createObjectStore("photos", {keyPath:"id", autoIncrement:true});
        store.createIndex("album", "album");
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
      request.onblocked = () => reject(new Error("請關閉其他網站分頁後重試。"));
    }).catch(error => { dbPromise = null; throw error; });
    return dbPromise;
  };
  async function transaction(mode, operation) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction("photos", mode);
      let result;
      tx.oncomplete = () => resolve(result);
      tx.onabort = tx.onerror = () => reject(tx.error || new Error("本機相簿操作失敗。"));
      try { operation(tx.objectStore("photos"), value => { result = value; }); }
      catch (error) { tx.abort(); reject(error); }
    });
  }
  const list = key => transaction("readonly", (store, done) => {
    const req = store.index("album").getAll(key);
    req.onsuccess = () => done(req.result.sort((a,b) => b.created - a.created || b.id - a.id));
  });
  async function moveOrRemove(mode, name, nextName) {
    if (!window.indexedDB || name === nextName) return;
    const key = albumKey(mode, name);
    return transaction("readwrite", store => {
      const cursor = store.index("album").openCursor(key);
      cursor.onsuccess = () => {
        const item = cursor.result;
        if (!item) return;
        if (nextName === undefined) item.delete();
        else item.update({...item.value, album:albumKey(mode, nextName)});
        item.continue();
      };
    });
  }
  function revokeThumbs() { urls.forEach(url => URL.revokeObjectURL(url)); urls = []; }
  function update() {
    const count = selected.size;
    all.disabled = busy || !photos.length;
    all.checked = count > 0 && count === photos.length;
    all.indeterminate = count > 0 && count < photos.length;
    get("-add").disabled = busy;
    get("-take-photo").disabled = busy;
    get("-download-all").disabled = busy || !photos.length;
    get("-download-selected").disabled = busy || !count;
    get("-delete").disabled = busy || !count;
    get("-delete-confirm").disabled = busy || !count;
    get("-download-selected").textContent = `下載所選（${count}）`;
    get("-delete").textContent = `刪除所選（${count}）`;
    grid.querySelectorAll("input").forEach(box => { box.disabled = busy; box.checked = selected.has(Number(box.value)); });
  }
  function render() {
    revokeThumbs();
    grid.replaceChildren();
    get("-target").textContent = `${current.label}・${current.name}｜${photos.length} 張照片`;
    if (!photos.length) grid.append("目前沒有照片，可點擊「拍攝照片」或「新增圖片」。");
    photos.forEach((photo, index) => {
      const card = document.createElement("article");
      card.className = "album-card";
      const button = document.createElement("button");
      button.type = "button";
      button.className = "album-thumb";
      button.setAttribute("aria-label", `瀏覽 ${photo.name}`);
      const img = document.createElement("img");
      img.loading = "lazy";
      img.alt = photo.name;
      const url = URL.createObjectURL(photo.thumb || photo.original);
      urls.push(url);
      img.src = url;
      button.append(img);
      button.onclick = () => showPhoto(index);
      const label = document.createElement("label");
      const box = document.createElement("input");
      box.type = "checkbox";
      box.value = photo.id;
      box.onchange = () => {
        if (box.checked) selected.add(photo.id); else selected.delete(photo.id);
        get("-delete-check").hidden = true;
        update();
      };
      label.append(box, ` 照片 ${String(index + 1).padStart(2,"0")}`);
      const download = document.createElement("button");
      download.type = "button";
      download.textContent = "下載原圖";
      download.onclick = () => saveBlob(photo.original, photo.name);
      card.append(button, label, download);
      grid.append(card);
    });
    update();
  }
  async function refresh() {
    photos = await list(current.key);
    selected = new Set();
    render();
  }
  async function run(action) {
    if (busy) return;
    busy = true; update();
    try { await action(); }
    catch (error) {
      status.textContent = error?.name === "QuotaExceededError" ? "本機儲存空間不足，請下載備份後清理照片。" : (error?.message || "相簿操作失敗。");
    } finally { busy = false; update(); }
  }
  async function thumb(file) {
    const url = URL.createObjectURL(file);
    try {
      const img = new Image();
      img.src = url;
      await img.decode();
      const ratio = Math.min(1, 320 / Math.max(img.naturalWidth, img.naturalHeight));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(img.naturalWidth * ratio));
      canvas.height = Math.max(1, Math.round(img.naturalHeight * ratio));
      canvas.getContext("2d").drawImage(img,0,0,canvas.width,canvas.height);
      return await new Promise(resolve => canvas.toBlob(resolve,"image/webp",.8));
    } finally { URL.revokeObjectURL(url); }
  }
  function saveBlob(blob, name) {
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url; anchor.download = name;
    document.body.append(anchor); anchor.click(); anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  }
  // ZIP store format (no compression): originals remain byte-for-byte unchanged.
  const crcTable = Uint32Array.from({length:256}, (_, n) => {
    for(let i=0;i<8;i++) n = (n>>>1) ^ ((n&1) ? 0xedb88320 : 0);
    return n>>>0;
  });
  async function zipPhotos(items) {
    if (items.length > 65535 || items.reduce((sum,p)=>sum+p.original.size+512,0) >= 0xffffffff) throw new Error("照片太多，請分批下載。");
    const parts=[], directory=[];
    let offset=0, directorySize=0;
    const encoder = new TextEncoder();
    for (let i=0;i<items.length;i++) {
      const photo=items[i], data=new Uint8Array(await photo.original.arrayBuffer());
      const filename=encoder.encode(`${String(i+1).padStart(3,"0")}_${photo.name.replace(/[\\/:*?"<>|]/g,"_")}`);
      let crc=0xffffffff;
      for(const byte of data) crc=(crc>>>8)^crcTable[(crc^byte)&255];
      crc=(crc^0xffffffff)>>>0;
      const local=new Uint8Array(30+filename.length), l=new DataView(local.buffer);
      l.setUint32(0,0x04034b50,true); l.setUint16(4,20,true); l.setUint16(6,0x800,true);
      l.setUint32(14,crc,true); l.setUint32(18,data.length,true); l.setUint32(22,data.length,true); l.setUint16(26,filename.length,true); local.set(filename,30);
      const central=new Uint8Array(46+filename.length), c=new DataView(central.buffer);
      c.setUint32(0,0x02014b50,true); c.setUint16(4,20,true); c.setUint16(6,20,true); c.setUint16(8,0x800,true);
      c.setUint32(16,crc,true); c.setUint32(20,data.length,true); c.setUint32(24,data.length,true); c.setUint16(28,filename.length,true); c.setUint32(42,offset,true); central.set(filename,46);
      parts.push(local,photo.original); directory.push(central); offset+=local.length+data.length; directorySize+=central.length;
    }
    const end=new Uint8Array(22), e=new DataView(end.buffer);
    e.setUint32(0,0x06054b50,true); e.setUint16(8,items.length,true); e.setUint16(10,items.length,true); e.setUint32(12,directorySize,true); e.setUint32(16,offset,true);
    return new Blob([...parts,...directory,end],{type:"application/zip"});
  }
  async function download(items, forceZip = false) {
    if (!items.length) return;
    if (items.length===1 && !forceZip) return saveBlob(items[0].original,items[0].name);
    status.textContent = "正在整理原始照片…";
    saveBlob(await zipPhotos(items), `戰果相簿-${current.name.replace(/[\\/:*?"<>|]/g,"_")}.zip`);
    status.textContent = `已準備 ${items.length} 張原始照片。`;
  }
  function showPhoto(index) {
    if (!photos[index]) return;
    viewed=index;
    if (viewerUrl) URL.revokeObjectURL(viewerUrl);
    const photo=photos[index];
    viewerUrl=URL.createObjectURL(photo.original);
    get("-image").src=viewerUrl;
    get("-caption").textContent=`${index+1} / ${photos.length} · ${photo.name}`;
    get("-prev").disabled=index===0;
    get("-next").disabled=index===photos.length-1;
    if (!viewer.open) viewer.showModal();
  }
  get("-prev").onclick=()=>showPhoto(viewed-1);
  get("-next").onclick=()=>showPhoto(viewed+1);
  get("-download-image").onclick=()=>{const p=photos[viewed];if(p)saveBlob(p.original,p.name);};
  viewer.addEventListener("keydown",e=>{if(e.key==="ArrowLeft")showPhoto(viewed-1);if(e.key==="ArrowRight")showPhoto(viewed+1);});
  get("-image").addEventListener("touchstart",e=>{touchStart=e.changedTouches[0].clientX;},{passive:true});
  get("-image").addEventListener("touchend",e=>{if(touchStart===null)return;const delta=e.changedTouches[0].clientX-touchStart;touchStart=null;if(Math.abs(delta)>50)showPhoto(viewed+(delta>0?-1:1));},{passive:true});
  viewer.addEventListener("close",()=>{get("-image").removeAttribute("src");if(viewerUrl)URL.revokeObjectURL(viewerUrl);viewerUrl="";});
  dialog.addEventListener("cancel",e=>{if(busy)e.preventDefault();});
  dialog.querySelector("form").addEventListener("submit",e=>{if(busy)e.preventDefault();});
  dialog.addEventListener("close",()=>{revokeThumbs();grid.replaceChildren();photos=[];selected.clear();});
  get("-add").onclick=()=>get("-files").click();
  get("-take-photo").onclick=()=>get("-camera").click();
  function addPhotos(input) {
    const files=Array.from(input.files); input.value="";
    if (!files.length || !dialog.open) return;
    run(async()=>{
      let added=0, failed=0;
      status.textContent="正在儲存照片…";
      try {
        for(const file of files) {
          if(!file.type.startsWith("image/")){failed++;continue;}
          let small;
          try { small=await thumb(file); } catch { failed++;continue; }
          await transaction("readwrite",store=>store.add({album:current.key,name:file.name,original:file,thumb:small,created:Date.now()}));
          added++;
        }
      } finally { await refresh(); }
      status.textContent=`已新增 ${added} 張照片${failed ? `，${failed} 張無法讀取` : ""}。`;
    });
  }
  get("-files").onchange=()=>addPhotos(get("-files"));
  get("-camera").onchange=()=>addPhotos(get("-camera"));
  all.onchange=()=>{selected=new Set(all.checked?photos.map(p=>p.id):[]);get("-delete-check").hidden=true;update();};
  get("-download-all").onclick=()=>run(()=>download(photos,true));
  get("-download-selected").onclick=()=>run(()=>download(photos.filter(p=>selected.has(p.id))));
  get("-delete").onclick=()=>{get("-delete-note").textContent=`確定永久刪除所選 ${selected.size} 張照片？戰果數值不受影響。`;get("-delete-check").hidden=false;};
  get("-delete-cancel").onclick=()=>{get("-delete-check").hidden=true;};
  get("-delete-confirm").onclick=()=>run(async()=>{
    const ids=[...selected];
    await transaction("readwrite",store=>ids.forEach(id=>store.delete(id)));
    get("-delete-check").hidden=true;
    await refresh();status.textContent=`已刪除 ${ids.length} 張照片。`;
  });
  window.gymAlbum = {
    open(mode,name,label) {
      if(dialog.open || busy)return;
      current={key:albumKey(mode,name),name,label};
      status.textContent="讀取本機照片…";get("-delete-check").hidden=true;
      get("-target").textContent=`${label}・${name}`;
      dialog.showModal();
      run(async()=>{await refresh();status.textContent="";});
    },
    rename:(mode,name,next)=>moveOrRemove(mode,name,next),
    remove:(mode,name)=>moveOrRemove(mode,name)
  };
})();
