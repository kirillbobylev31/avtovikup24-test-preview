/* 2026-11-24 Yandex.Metrika goals for Lion Motors (counter 46297509). ASCII only.
   Lead goals: lead_form (any form) + lead_main, lead_home_bottom, lead_callback, lead_calc,
   lead_estimate, lead_contacts, lead_service, lead_landing, lead_other.
   Click goals: click_phone, click_max, click_telegram, click_whatsapp.
   Success code pushes ids into window.lmGoalQ (works before this file loads). */
(function (w, d) {
    'use strict';
    if (w.lmGoal && w.lmGoal.lm) return;
    var CID = 46297509, last = {};

    function send(id) {
        try {
            if (typeof w.ym === 'function') { w.ym(CID, 'reachGoal', id); return true; }
            var c = w['yaCounter' + CID];
            if (c && typeof c.reachGoal === 'function') { c.reachGoal(id); return true; }
        } catch (e) {}
        return false;
    }
    function fire(id) {
        if (send(id)) return;
        var n = 0, t = setInterval(function () {
            if (send(id) || ++n > 80) clearInterval(t); /* wait up to 20 s for the async counter */
        }, 250);
    }
    function goal(id) {
        if (!id || typeof id !== 'string') return;
        var now = +new Date();
        if (last[id] && now - last[id] < 1500) return; /* de-dup double clicks / double hooks */
        last[id] = now;
        fire(id);
        if (id.indexOf('lead_') === 0 && id !== 'lead_form') goal('lead_form');
    }
    goal.lm = true;
    w.lmGoal = goal;

    var q = w.lmGoalQ;
    w.lmGoalQ = { push: function () { for (var i = 0; i < arguments.length; i++) goal(arguments[i]); } };
    if (q && q.length) for (var i = 0; i < q.length; i++) goal(q[i]);

    function linkGoal(href) {
        href = (href || '').toLowerCase();
        if (href.indexOf('tel:') === 0) return 'click_phone';
        if (/^https?:\/\/([a-z0-9-]+\.)*max\.ru(\/|$)/.test(href)) return 'click_max';
        if (href.indexOf('tg:') === 0 || /^https?:\/\/([a-z0-9-]+\.)*(t\.me|telegram\.me|telegram\.org)(\/|$)/.test(href)) return 'click_telegram';
        if (href.indexOf('whatsapp:') === 0 || /^https?:\/\/([a-z0-9-]+\.)*(wa\.me|whatsapp\.com)(\/|$)/.test(href)) return 'click_whatsapp';
        return null;
    }
    function onClick(e) {
        var el = e.target;
        while (el && el !== d && !(el.tagName === 'A' && el.getAttribute('href'))) el = el.parentNode;
        if (!el || el === d) return;
        var g = linkGoal(el.getAttribute('href'));
        if (g) goal(g);
    }
    if (d.addEventListener) d.addEventListener('click', onClick, true);

    /* /estimate/ "Online" form (api:main.feedback, full page POST): success alert is server-rendered */
    function scan() {
        try {
            if (d.querySelector('.api-mainfeedback .uk-alert-success')) {
                goal(location.pathname.indexOf('/estimate') === 0 ? 'lead_estimate' : 'lead_other');
            }
        } catch (e) {}
    }
    if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', scan); else scan();
})(window, document);
