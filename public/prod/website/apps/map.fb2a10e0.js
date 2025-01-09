import{c as k}from"../chunk/app.00f60c1a.js";import{L as v}from"../chunk/mea7c17f54636b2eb.b4306fba.js";import{c as L}from"../chunk/strings.21296655.js";import{m as b}from"../chunk/metadata.b8abafd4.js";import{d as E,o as $,b as x,i as W}from"../chunk/m65f5fa544a1740a1.7b10e020.js";import{r as M}from"../chunk/m6da39757f54588d4.ace4ae98.js";import"../chunk/m3de319be7aade402.79387321.js";import"../chunk/m70dbbcb1127c88ad.71ba0ef2.js";import"../chunk/mf9abf691f893f8d3.7aa4596b.js";import"../chunk/m894487a3c8d2fafa.ba09805d.js";const A=7,B=E({__name:"map",props:{positions:{}},setup(p){var m;console.log(p.positions);const g=(m=b())==null?void 0:m.googleMapApiKey,i=M();let o=null,a=[];const n=new v({apiKey:g,version:"weekly"}),f=async()=>{const d=L("google-map-input"),{Map:l}=await n.importLibrary("maps"),{AdvancedMarkerElement:u}=await n.importLibrary("marker"),{InfoWindow:h}=await n.importLibrary("maps"),s=new google.maps.LatLngBounds;o=new l(i.value,{zoom:A,mapId:d}),p.positions.forEach(t=>{if(t.attrs.latitude&&t.attrs.longitude){const e={lat:parseFloat(t.attrs.latitude),lng:parseFloat(t.attrs.longitude)};s.extend(e);const c=new u({map:o,position:e,title:t.local.title,gmpDraggable:!1}),y=`
             <div style="padding: 0 15px;">
              <h6>${t.local.title}</h6>
            </div>
            `,w=`
                <div style="padding: 15px;">
                    <p><strong>Office:</strong> ${t.local.attrs.office||"Not found"}</p>
                    <p><strong>Address:</strong> ${t.local.attrs.address||"Not found"}</p>
                    <p><strong>Phone:</strong> ${t.attrs.phone||"Not found"}</p>
                    <p><strong>Email:</strong> ${t.attrs.email||"Not found"}</p>
                    <p><a href="https://maps.google.com/?q=${t.attrs.latitude},${t.attrs.longitude}" target="_blank">View in google map</a></p>
                </div>
            `,r=new h({content:y+w,maxWidth:300});a.push(r),c.addListener("click",()=>{r.setPosition({lat:e.lat,lng:e.lng}),a.forEach(_=>_.close()),r.open({anchor:c,map:o})})}}),s.isEmpty()||o.fitBounds(s),o.addListener("click",()=>{a.forEach(t=>t.close())})};return $(()=>{f()}),(d,l)=>(x(),W("div",{ref_key:"mapWrapper",ref:i,class:"map-container"},null,512))}});const N=k("map",B);N.mount();
