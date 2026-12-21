/* extras.js - Donate photos + removes Dua/Hadith and Announcements.
   Load it AFTER script.js and update.js. */
'use strict';

/* 1. Dua/Hadith and Announcements are removed from the page, so these do nothing now */
function renderDuaHadith() { }
function renderAnnouncements() { }

/* 2. Donate: the existing look stays exactly as it is, a photo strip is added under it */
function addDonatePhotos() {
    const card = document.querySelector('#donateCard');
    if (!card || typeof D === 'undefined' || !D) return;
    const old = card.querySelector('.donate-photos');
    if (old) old.remove();

    const list = ((D.donate || {}).photos || []).slice(0, 6);      // maximum 6 photos
    if (!list.length) return;

    const box = document.createElement('div');
    box.className = 'donate-photos';
    list.forEach(function (p) {
        const src = typeof p === 'string' ? p : (p && p.src);
        const alt = (p && p.alt) || 'Donate photo';
        if (!src) return;
        const img = document.createElement('img');
        img.src = src; img.alt = alt; img.loading = 'lazy';
        img.addEventListener('error', function () { img.remove(); });   // photo not uploaded yet: hide it
        img.addEventListener('click', function () {                     // tap to open big
            const lb = document.querySelector('#lightbox'), li = document.querySelector('#lightboxImg');
            if (!lb || !li) return;
            li.src = src; li.alt = alt;
            if (lb.showModal) lb.showModal();
        });
        box.appendChild(img);
    });
    card.appendChild(box);
}

(function () {
    const baseRenderDonate = renderDonate;        // keep the donate code you already have
    renderDonate = function () {
        baseRenderDonate();
        addDonatePhotos();
    };
})();