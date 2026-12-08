const MENU=[
{id:"o",nama:"Basreng Original",desk:"Gurih asin, bumbu daun jeruk",harga:7000},
{id:"p",nama:"Basreng Pedas",desk:"Cabai kering, pedas nendang",harga:7000}
];

const MENUJASA=[
  {id:"L",
    nama:"Lite",
    desk:"1 Pilihan desain, Maksimal Menu: 10, QR Code, Link Menu Digital, Kategori Menu, Tombol WhatsApp, Informasi Lokasi, Batas Revisi: 1x.",
    harga:50000},
    {id:"P",
      nama:"Plus",
      desk:"2 Pilihan desain, Maksimal Menu: 25, QR Code, Link Menu Digital, Kategori Menu, Tombol WhatsApp, Informasi Lokasi, Batas Revisi: 2x.",
      harga:75000},
      {id:"PR",
        nama:"Premium",
        desk:"3 Pilihan desain, Maksimal Menu: 50, QR Code, Link Menu Digital, Kategori Menu, Tombol WhatsApp, Informasi Lokasi, Batas Revisi: 3x.",
        harga:100000
  }
]

const qty={o:0,p:0,L:1,P:1,PR:1};
const rp=n=>"Rp"+n.toLocaleString("id-ID");
const list=document.getElementById("list"),wa=document.getElementById("wa");

const list2=document.getElementById("list2"),wa2=document.getElementById("wa2");

list2.innerHTML=MENUJASA.map(m=>`<li><div><b>${m.nama}</b><small>${m.desk}</small><button class="priceJasa" data-id="${m.id}">${rp(m.harga)}</button></div></li>`).join("");

list.innerHTML=MENU.map(m=>`<li><div><b>${m.nama}</b><small>${m.desk}</small><span class="price">${rp(m.harga)}</span></div>

<div class="qty"><button aria-label="Kurangi ${m.nama}" data-id="${m.id}" data-d="-1">−</button><output id="q-${m.id}">0</output><button aria-label="Tambah ${m.nama}" data-id="${m.id}" data-d="1">+</button></div></li>`).join("");

list.addEventListener("click",e=>{
  const b=e.target.closest("button");if(!b)return;
  const id=b.dataset.id;qty[id]=Math.max(0,qty[id]+Number(b.dataset.d));
  document.getElementById("q-"+id).textContent=qty[id];update();
});

list2.addEventListener("click",e=>{
  const b=e.target.closest(".priceJasa");
  if(!b)return;

  const pilihan=MENUJASA.find(m=>m.id===b.dataset.id);
  if(!pilihan)return;

  const teks=`Halo BAPER, saya mau pesan Jasa Menu Digital:\n`
    +`- Paket: ${pilihan.nama}\n`
    +`- Harga: ${rp(pilihan.harga)}\n`
    +`- Rincian: ${pilihan.desk}`;

  const no=document.getElementById("wanum").value.replace(/\D/g,"");
  window.open(`https://wa.me/${no}?text=${encodeURIComponent(teks)}`,"_blank");
});

function jasa(){
  const jasaPilihan=MENUJASA.find(m=>qty[m.id]>0);
  return jasaPilihan ? `${jasaPilihan.nama} (${rp(jasaPilihan.harga)})` : "Tidak ada jasa yang dipilih";
}
function total(){return MENU.reduce((s,m)=>s+m.harga*qty[m.id],0)}
function update(){document.getElementById("total").textContent=rp(total());wa.disabled=total()===0}
wa.onclick=()=>{
  const baris=MENU.filter(m=>qty[m.id]>0).map(m=>`- ${m.nama} x${qty[m.id]}`).join("\n");
  const teks=`Halo BAPER, saya mau pesan:\n${baris}\nTotal: ${rp(total())}`;
  const no=document.getElementById("wanum").value.replace(/\D/g,"");
  window.open(`https://wa.me/${no}?text=${encodeURIComponent(teks)}`,"_blank");
};

document.querySelector(".priceJasa").onclick=()=>{
  const baris=MENUJASA.filter(m=>qty[m.id]>0).map(m=>`- ${m.nama}`).join("\n");
  const teks=`Halo BAPER, saya mau pesan Jasa Menu Digital:\n${baris}\nJasa Pilihan: ${(jasa())}`;
  const no=document.getElementById("wanum").value.replace(/\D/g,"");
  window.open(`https://wa.me/${no}?text=${encodeURIComponent(teks)}`,"_blank");
};

const box=document.getElementById("qr"),inp=document.getElementById("url");
function draw(){
  box.innerHTML="<img src='https://api.qrserver.com/v1/create-qr-code/?size=200x200&data="+encodeURIComponent(inp.value)+"'>";
}

inp.addEventListener("input",draw);draw();
