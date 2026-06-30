/* empty css                      */import{S as m,i as l}from"./assets/vendor-B07T6_gy.js";(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))a(e);new MutationObserver(e=>{for(const t of e)if(t.type==="childList")for(const i of t.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&a(i)}).observe(document,{childList:!0,subtree:!0});function r(e){const t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?t.credentials="include":e.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function a(e){if(e.ep)return;e.ep=!0;const t=r(e);fetch(e.href,t)}})();const c=document.querySelector(".form-search"),f=document.querySelector(".form-input"),o=document.querySelector(".gallery"),u=document.getElementById("loader");document.querySelector(".form-clear");const h="56498857-093082d3f79dc0abc424cf2fd",g="https://pixabay.com/api/";let y=new m(".gallery a",{captionsData:"alt",captionDelay:250});c.addEventListener("submit",n=>{n.preventDefault();const s=f.value.trim();if(!s){l.warning({title:"Warning",message:"Please enter a search query!",position:"topRight"});return}o.innerHTML='<p class="gallery-loading-text">Loading images, please wait...</p>',u.classList.remove("is-hidden");const r=new URLSearchParams({key:h,q:s,image_type:"photo",orientation:"horizontal",safesearch:"true",per_page:15}),a=`${g}?${r.toString()}`;fetch(a).then(e=>{if(!e.ok)throw new Error(`HTTP hata kodu: ${e.status}`);return e.json()}).then(e=>{if(u.classList.add("is-hidden"),c.reset(),e.hits.length===0){o.innerHTML="",l.error({title:"Error",message:"Sorry, there are no images matching your search query. Please try again!",position:"topRight"});return}L(e.hits)}).catch(e=>{u.classList.add("is-hidden"),o.innerHTML="",c.reset(),l.error({title:"Error",message:`Bir sistem hatası oluştu: ${e.message}`,position:"topRight"})})});function L(n){const s=n.map(({webformatURL:r,largeImageURL:a,tags:e,likes:t,views:i,comments:p,downloads:d})=>`
      <li class="card">
        <a class="card-link" href="${a}">
          <img class="card-image" src="${r}" alt="${e}" title="${e}"/>
        </a>
        <ul class="card-stats">
          <li class="stat-item">
            <span class="stat-label">Likes</span>
            <span class="stat-value">${t}</span>
          </li>
          <li class="stat-item">
            <span class="stat-label">Views</span>
            <span class="stat-value">${i}</span>
          </li>
          <li class="stat-item">
            <span class="stat-label">Comments</span>
            <span class="stat-value">${p}</span>
          </li>
          <li class="stat-item">
            <span class="stat-label">Downloads</span>
            <span class="stat-value">${d}</span>
          </li>
        </ul>
      </li>
    `).join("");o.innerHTML=s,y.refresh()}
//# sourceMappingURL=index.js.map
