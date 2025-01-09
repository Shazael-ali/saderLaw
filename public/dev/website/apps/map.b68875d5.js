import{c as v}from"../chunk/app.6079e579.js";import{L as k}from"../chunk/mea7c17f54636b2eb.b4306fba.js";import{c as L}from"../chunk/strings.21296655.js";import{m as b}from"../chunk/metadata.b8abafd4.js";import{d as x,o as E,b as $,i as W}from"../chunk/m65f5fa544a1740a1.c056b8bb.js";import{r as A}from"../chunk/m6da39757f54588d4.fa6afe57.js";import{_ as M}from"../chunk/_plugin-vue_export-helper.c27b6911.js";import"../chunk/m3de319be7aade402.38fb5caf.js";import"../chunk/m70dbbcb1127c88ad.71ba0ef2.js";import"../chunk/mf8968d6d9044cb78.3971ca39.js";import"../chunk/mf9abf691f893f8d3.33515f93.js";import"../chunk/m894487a3c8d2fafa.ba09805d.js";const B=7,C=x({__name:"map",props:{positions:{}},setup(p){var m;console.log(p.positions);const f=(m=b())==null?void 0:m.googleMapApiKey,i=A();let o=null,a=[];const n=new k({apiKey:f,version:"weekly"}),g=async()=>{const d=L("google-map-input"),{Map:l}=await n.importLibrary("maps"),{AdvancedMarkerElement:u}=await n.importLibrary("marker"),{InfoWindow:_}=await n.importLibrary("maps"),s=new google.maps.LatLngBounds;o=new l(i.value,{zoom:B,mapId:d}),p.positions.forEach(t=>{if(t.attrs.latitude&&t.attrs.longitude){const e={lat:parseFloat(t.attrs.latitude),lng:parseFloat(t.attrs.longitude)};s.extend(e);const c=new u({map:o,position:e,title:t.local.title,gmpDraggable:!1}),h=`
             <div style="padding: 0 15px;">
              <h6>${t.local.title}</h6>
            </div>
            `,y=`
                <div style="padding: 15px;">
                    <p><strong>Office:</strong> ${t.local.attrs.office||"Not found"}</p>
                    <p><strong>Address:</strong> ${t.local.attrs.address||"Not found"}</p>
                    <p><strong>Phone:</strong> ${t.attrs.phone||"Not found"}</p>
                    <p><strong>Email:</strong> ${t.attrs.email||"Not found"}</p>
                    <p><a href="https://maps.google.com/?q=${t.attrs.latitude},${t.attrs.longitude}" target="_blank">View in google map</a></p>
                </div>
            `,r=new _({content:h+y,maxWidth:300});a.push(r),c.addListener("click",()=>{r.setPosition({lat:e.lat,lng:e.lng}),a.forEach(w=>w.close()),r.open({anchor:c,map:o})})}}),s.isEmpty()||o.fitBounds(s),o.addListener("click",()=>{a.forEach(t=>t.close())})};return E(()=>{g()}),(d,l)=>($(),W("div",{ref_key:"mapWrapper",ref:i,class:"map-container"},null,512))}});const N=M(C,[["__file","map.vue"]]),I=v("map",N);I.mount();
//# sourceMappingURL=map.b68875d5.js.map
