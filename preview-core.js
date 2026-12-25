
        (function () {
            'use strict';

            const $ = (id) => document.getElementById(id);
            const isTestMode = window.location.search.includes('test=true') || window.__TEST__ === true;

            /* ---------------- i18n ---------------- */
            const T = {
                ar: {
                    today: 'اليوم',
                    all: 'الكل', active: 'غير مكتملة', completed: 'مكتملة',
                    doneOf: (d, t) => `${d} من ${t} مكتملة`,
                    noTasks: 'لا توجد مهام بعد',
                    emptyAll: 'لا توجد مهام في هذا اليوم',
                    emptyAllHint: 'اكتب مهمة فوق واضغط +',
                    emptyActive: 'كل المهام مكتملة',
                    emptyCompleted: 'لا توجد مهام مكتملة',
                    placeholder: '. . . أضف مهمة جديدة',
                    addFirst: '✏️ اكتب المهمة أولاً...',
                    more: 'المزيد',
                    menuTitle: 'الإعدادات',
                    dayNav: 'التنقل بين الأيام',
                    reminders: 'التذكير اليومي',
                    reminderSave: 'حفظ',
                    reminderClear: 'إلغاء',
                    remindersOn: (t) => `التذكير ${t}`,
                    remindersOff: 'التذكيرات غير مفعلة',
                    darkMode: 'الوضع الليلي',
                    notifications: 'الإشعارات',
                    language: 'اللغة',
                    languageValue: 'English',
                    exportPdf: 'تصدير PDF',
                    install: 'تثبيت التطبيق',
                    dangerZone: 'إجراءات',
                    clearDone: 'مسح المهام المكتملة',
                    clearAll: 'مسح مهام اليوم',
                    signOut: 'تسجيل الخروج',
                    rowMenu: 'خيارات المهمة',
                    edit: 'تعديل',
                    moveUp: 'تحريك لأعلى',
                    moveDown: 'تحريك لأسفل',
                    del: 'حذف',
                    cancel: 'إلغاء',
                    save: 'حفظ',
                    confirmClearDoneTitle: 'مسح المهام المكتملة',
                    confirmClearDone: (n) => `سيتم حذف ${n} مهمة مكتملة نهائياً.`,
                    confirmClearAllTitle: 'مسح مهام اليوم',
                    confirmClearAll: (d) => `سيتم حذف جميع مهام يوم ${d} نهائياً.`,
                    confirmSignOutTitle: 'تسجيل الخروج',
                    confirmSignOut: 'سيتم تسجيل خروجك من هذا الجهاز. مهامك تبقى محفوظة عليه.',
                    deleted: 'تم الحذف',
                    saved: 'تم الحفظ',
                    notifDenied: 'الإشعارات محظورة بواسطة المتصفح. يمكنك تفعيلها من إعدادات الموقع.',
                    notifUnsupported: 'متصفحك لا يدعم الإشعارات',
                    notifOn: 'الإشعارات مفعلة',
                    reminderSaved: (t) => `تم حفظ وقت التذكير: ${t}`,
                    reminderCleared: 'تم إلغاء التذكير',
                    reminderNotifTitle: 'تذكير المهام',
                    reminderNotifBody: (n) => `لديك ${n} مهمة غير مكتملة اليوم.`,
                    reminderNotifNone: 'مبروك! لا توجد مهام متبقية اليوم.',
                    migrated: (n) => `تم ترحيل ${n} مهمة غير مكتملة إلى اليوم`,
                    iosInstall: 'للتثبيت على الآيفون: زر المشاركة في سفاري ثم "إضافة إلى الشاشة الرئيسية"',
                    installHint: 'التطبيق مثبت بالفعل أو التثبيت غير متاح على هذا المتصفح',
                    localAccount: 'حساب محلي'
                },
                en: {
                    today: 'Today',
                    all: 'All', active: 'Active', completed: 'Completed',
                    doneOf: (d, t) => `${d} of ${t} done`,
                    noTasks: 'No tasks yet',
                    emptyAll: 'No tasks on this day',
                    emptyAllHint: 'Type a task above and press +',
                    emptyActive: 'All tasks are done',
                    emptyCompleted: 'No completed tasks',
                    placeholder: '. . . Add a new task',
                    addFirst: '✏️ Write the task first...',
                    more: 'More',
                    menuTitle: 'Settings',
                    dayNav: 'Day navigation',
                    reminders: 'Daily reminder',
                    reminderSave: 'Save',
                    reminderClear: 'Clear',
                    remindersOn: (t) => `Reminder ${t}`,
                    remindersOff: 'Reminders off',
                    darkMode: 'Dark mode',
                    notifications: 'Notifications',
                    language: 'Language',
                    languageValue: 'عربي',
                    exportPdf: 'Export PDF',
                    install: 'Install app',
                    dangerZone: 'Actions',
                    clearDone: 'Clear completed',
                    clearAll: 'Clear this day',
                    signOut: 'Sign out',
                    rowMenu: 'Task options',
                    edit: 'Edit',
                    moveUp: 'Move up',
                    moveDown: 'Move down',
                    del: 'Delete',
                    cancel: 'Cancel',
                    save: 'Save',
                    confirmClearDoneTitle: 'Clear completed',
                    confirmClearDone: (n) => `${n} completed task(s) will be permanently deleted.`,
                    confirmClearAllTitle: 'Clear this day',
                    confirmClearAll: (d) => `All tasks for ${d} will be permanently deleted.`,
                    confirmSignOutTitle: 'Sign out',
                    confirmSignOut: 'You will be signed out on this device. Your tasks stay saved on it.',
                    deleted: 'Deleted',
                    saved: 'Saved',
                    notifDenied: 'Notifications are blocked by your browser. You can enable them in site settings.',
                    notifUnsupported: 'Your browser does not support notifications',
                    notifOn: 'Notifications are on',
                    reminderSaved: (t) => `Reminder time saved: ${t}`,
                    reminderCleared: 'Daily reminder cancelled',
                    reminderNotifTitle: 'Task Reminder',
                    reminderNotifBody: (n) => `You have ${n} incomplete task(s) today.`,
                    reminderNotifNone: 'Congratulations! No pending tasks today.',
                    migrated: (n) => `${n} unfinished task(s) moved to today`,
                    iosInstall: 'To install on iOS: tap Share in Safari, then "Add to Home Screen"',
                    installHint: 'Already installed or not available in this browser',
                    localAccount: 'Local account'
                }
            };

            /* ---------------- storage ---------------- */
            /* preview builds run on their own storage namespace so they never touch the real account */
            const IS_PREVIEW = /(^|\/)preview-[a-z]+\.html$/.test(window.location.pathname);
            const ACCOUNT_EMAIL = (localStorage.getItem('userEmail') || localStorage.getItem('user_email') || '').trim()
                || (IS_PREVIEW ? 'heka01020268132@gmail.com' : '');
            const ACCOUNT_NAME = IS_PREVIEW ? 'Ebrahem Mohamed' : (localStorage.getItem('userName') || '');
            const ACCOUNT_KEY = IS_PREVIEW ? 'preview-demo' : (ACCOUNT_EMAIL ? ACCOUNT_EMAIL.toLowerCase().replace(/[^a-z0-9@._-]/g, '_') : 'local');
            const KEY = (name) => 'tm:' + ACCOUNT_KEY + ':' + name;

            if (IS_PREVIEW) {
                try {
                    if (!localStorage.getItem(KEY('tasks'))) {
                        const demoDay = new Date().toLocaleDateString('en-CA');
                        const demo = {};
                        demo[demoDay] = [
                            { id: 'demo1', text: 'مراجعة درس الفيزياء', completed: true, order: 0 },
                            { id: 'demo2', text: 'حل مسائل الرياضة صفحة ٤٢', completed: false, order: 1 },
                            { id: 'demo3', text: 'Review React hooks', completed: false, order: 2 },
                            { id: 'demo4', text: 'مراجعة سورة الملك', completed: false, order: 3 }
                        ];
                        localStorage.setItem(KEY('tasks'), JSON.stringify(demo));
                        localStorage.setItem(KEY('lastMigration'), demoDay);
                        if (!localStorage.getItem(KEY('reminderTime'))) localStorage.setItem(KEY('reminderTime'), '20:00');
                    }
                } catch (e) {}
            }

            function readJSON(key, fallback) {
                try {
                    const raw = localStorage.getItem(key);
                    if (!raw) return fallback;
                    const v = JSON.parse(raw);
                    return v == null ? fallback : v;
                } catch (e) { return fallback; }
            }
            function writeJSON(key, value) {
                try { localStorage.setItem(key, JSON.stringify(value)); return true; }
                catch (e) { toast(currentLang === 'ar' ? 'تعذر الحفظ على هذا الجهاز' : 'Could not save on this device', 'error'); return false; }
            }

            /* ---------------- state ---------------- */
            let currentLang = localStorage.getItem('language') === 'en' ? 'en' : 'ar';
            const todayISO = () => new Date().toLocaleDateString('en-CA');
            let todayStr = todayISO();
            let currentDate = todayStr;
            let tasksByDate = {};
            let currentFilter = 'all';
            let editingId = null;
            let reminderTime = null;
            let lastReminderDate = null;
            let reminderTimer = null;
            let dayTimer = null;
            let clockTimer = null;
            let deferredPrompt = null;
            let dialogResolver = null;

            const t = () => T[currentLang];

            /* ---------------- dom ---------------- */
            const taskListEl = $('taskList');
            const taskInput = $('taskInput');
            const dateSelector = $('dateSelector');
            const sheetBackdrop = $('sheetBackdrop');
            const sheetTitle = $('sheetTitle');
            const sheetBody = $('sheetBody');
            const dialogBackdrop = $('dialogBackdrop');
            const toastEl = $('toast');

            /* ---------------- ui bits ---------------- */
            function toast(msg, kind) {
                if (!toastEl || !msg) return;
                toastEl.textContent = msg;
                toastEl.className = 'toast show' + (kind === 'error' ? ' error' : '');
                clearTimeout(toast._t);
                toast._t = setTimeout(() => { toastEl.className = 'toast'; }, 2400);
            }

            function confirmDialog(opts) {
                $('dialogTitle').textContent = opts.title || '';
                $('dialogBody').textContent = opts.body || '';
                $('dialogConfirm').textContent = opts.confirmLabel || t().del;
                $('dialogCancel').textContent = t().cancel;
                dialogBackdrop.classList.add('open');
                setTimeout(() => $('dialogCancel').focus(), 30);
                return new Promise((resolve) => { dialogResolver = resolve; });
            }
            function closeDialog(result) {
                dialogBackdrop.classList.remove('open');
                if (dialogResolver) { const r = dialogResolver; dialogResolver = null; r(result); }
            }

            function openSheet(title, html) {
                sheetTitle.textContent = title;
                sheetBody.innerHTML = html;
                sheetBackdrop.classList.add('open');
            }
            function closeSheet() {
                sheetBackdrop.classList.remove('open');
                sheetBody.innerHTML = '';
            }

            /* ---------------- dates ---------------- */
            function parseISO(iso) { return new Date(iso + 'T00:00:00'); }
            function addDays(iso, n) {
                const d = parseISO(iso);
                d.setDate(d.getDate() + n);
                return d.toLocaleDateString('en-CA');
            }
            function formatLong(iso) {
                return parseISO(iso).toLocaleDateString(currentLang === 'ar' ? 'ar-EG' : 'en-US', {
                    day: 'numeric', month: 'long', year: 'numeric'
                });
            }
            // the date is drawn as three separate pieces so the browser can never
            // reorder the numbers: day first, then month, then year
            function dateParts(iso) {
                const d = parseISO(iso);
                const loc = currentLang === 'ar' ? 'ar-EG' : 'en-US';
                return {
                    day: d.toLocaleDateString(loc, { day: 'numeric' }),
                    month: d.toLocaleDateString(loc, { month: 'long' }),
                    year: d.toLocaleDateString(loc, { year: 'numeric' })
                };
            }
            function hijriParts(iso) {
                const d = parseISO(iso);
                try {
                    const parts = new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura', {
                        day: 'numeric', month: 'long', year: 'numeric'
                    }).formatToParts(d);
                    const get = (type) => (parts.find((p) => p.type === type) || {}).value || '';
                    return {
                        day: get('day'),
                        month: get('month'),
                        year: get('year').replace(/\s*هـ?\s*$/, '').trim()
                    };
                } catch (e) { return null; }
            }
            // wraps a formatted date so it stays a single, un-reorderable run inside a sentence
            const isolate = (text) => '\u2068' + text + '\u2069';
            function weekday(iso) {
                return parseISO(iso).toLocaleDateString(currentLang === 'ar' ? 'ar-EG' : 'en-US', { weekday: 'long' });
            }
            function hijri(iso) {
                try {
                    const d = parseISO(iso);
                    if (currentLang === 'ar') {
                        let f = new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura', {
                            day: 'numeric', month: 'long', year: 'numeric'
                        }).format(d);
                        return f.replace(/هـ/g, '').trim() + ' هـ';
                    }
                    const parts = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', {
                        day: 'numeric', month: 'long', year: 'numeric'
                    }).formatToParts(d);
                    let day = '', mon = '', yr = '';
                    parts.forEach((p) => {
                        if (p.type === 'day') day = p.value;
                        if (p.type === 'month') mon = p.value;
                        if (p.type === 'year') yr = p.value;
                    });
                    return `${day} ${mon} ${yr.replace(/\s*AH\s*/g, '')}`;
                } catch (e) { return ''; }
            }

            function renderDayHeader() {
                $('dayWeek').textContent = weekday(currentDate);

                /* day and month only on the card: the year is the piece the browser can
                   reorder against the day, and a day planner does not need it here.
                   The full date stays in the date picker, the print header and the
                   screen-reader label. */
                const p = dateParts(currentDate);
                $('dDay').textContent = p.day;
                $('dMonth').textContent = p.month;

                const hijriLine = $('dayHijri');
                const h = currentLang === 'ar' ? hijriParts(currentDate) : null;
                if (h) {
                    hijriLine.innerHTML =
                        '<span class="num">' + escapeHtml(h.day) + '</span> ' +
                        '<span>' + escapeHtml(h.month) + '</span>';
                } else {
                    hijriLine.textContent = hijri(currentDate);
                }

                dateSelector.value = currentDate;
                $('dayMain').setAttribute('aria-label', weekday(currentDate) + ' ' + formatLong(currentDate));
                $('dYear').textContent = ' ' + p.year;
                $('dYear').style.display = 'none';
                if (h) hijriLine.insertAdjacentHTML('beforeend', ' <span class="num h-year" style="display:none">' + escapeHtml(h.year) + ' هـ</span>');
                $('todayChip').hidden = currentDate === todayStr;
                $('prevDay').title = t().today + ' -1';
                $('nextDay').title = t().today + ' +1';
            }

            function tickClock() {
                const now = new Date();
                const h = now.getHours();
                const m = String(now.getMinutes()).padStart(2, '0');
                $('localTime').textContent = `${h % 12 || 12}:${m} ${h >= 12 ? (currentLang === 'ar' ? 'م' : 'PM') : (currentLang === 'ar' ? 'ص' : 'AM')}`;
            }

            /* ---------------- tasks ---------------- */
            function listFor(date) {
                if (!Array.isArray(tasksByDate[date])) tasksByDate[date] = [];
                return tasksByDate[date];
            }
            function saveTasks() { writeJSON(KEY('tasks'), tasksByDate); }
            function setList(date, list) {
                tasksByDate[date] = list.map((x, i) => ({ ...x, order: i }));
                saveTasks();
            }
            function escapeHtml(s) {
                return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({
                    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
                }[c]));
            }

            function renderSummary() {
                const list = listFor(currentDate);
                const done = list.filter((x) => x.completed).length;
                $('summaryText').textContent = list.length
                    ? (currentLang === 'ar'
                        ? `${done} من ${list.length} مكتملة`
                        : `${done} of ${list.length} done`)
                    : t().noTasks;
                const pct = list.length ? Math.round((done / list.length) * 100) : 0;
                $('progressFill').style.width = pct + '%';
                $('reminderStateText').textContent = reminderTime ? t().remindersOn(reminderTime) : t().remindersOff;
                $('reminderState').classList.toggle('on', !!reminderTime);
                $('reminderState').querySelector('i').className = reminderTime ? 'fas fa-bell' : 'fas fa-bell-slash';
            }

            function renderFilters() {
                document.querySelectorAll('.seg').forEach((b) => b.classList.toggle('active', b.dataset.filter === currentFilter));
            }

            function renderTasks() {
                const all = listFor(currentDate);
                const list = currentFilter === 'all' ? all : all.filter((x) => currentFilter === 'active' ? !x.completed : x.completed);

                if (!list.length) {
                    const msg = currentFilter === 'all'
                        ? (currentDate === todayStr ? t().noTasks : t().emptyAll)
                        : currentFilter === 'active' ? t().emptyActive : t().emptyCompleted;
                    const hint = currentFilter === 'all' ? `<div style="margin-top:6px;font-size:.8rem">${escapeHtml(t().emptyAllHint)}</div>` : '';
                    taskListEl.innerHTML = `<li class="empty"><i class="fas fa-clipboard-list"></i>${escapeHtml(msg)}${hint}</li>`;
                } else {
                    taskListEl.innerHTML = list.map((task) => {
                        const editing = editingId === task.id;
                        return `<li class="task ${task.completed ? 'done' : ''}" data-id="${task.id}">
                            <button class="check" data-act="toggle" aria-pressed="${task.completed}" aria-label="${escapeHtml(task.text)}"><i class="fas fa-check"></i></button>
                            <div class="task-body" data-act="edit">
                                ${editing
                                    ? `<input class="task-edit-input" type="text" value="${escapeHtml(task.text)}" data-edit-id="${task.id}" />`
                                    : `<span class="task-text">${escapeHtml(task.text)}</span>`}
                            </div>
                            <button class="row-more" data-act="menu" aria-label="${escapeHtml(t().rowMenu)}"><i class="fas fa-ellipsis-vertical"></i></button>
                        </li>`;
                    }).join('');
                }
                renderSummary();
                if (editingId) {
                    const input = taskListEl.querySelector('.task-edit-input');
                    if (input) { input.focus(); input.setSelectionRange(input.value.length, input.value.length); }
                }
            }

            function renderAll() {
                renderDayHeader();
                renderFilters();
                renderTasks();
            }

            /* ---------------- actions ---------------- */
            function addTask() {
                const text = taskInput.value.trim();
                if (!text) {
                    taskInput.placeholder = t().addFirst;
                    setTimeout(() => { taskInput.placeholder = t().placeholder; }, 1500);
                    taskInput.focus();
                    return;
                }
                const id = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : String(Date.now() + Math.random());
                const list = listFor(currentDate);
                setList(currentDate, [...list, { id, text, completed: false, order: list.length }]);
                taskInput.value = '';
                taskInput.focus();
                renderTasks();
            }

            function toggleTask(id) {
                const list = listFor(currentDate).map((x) => x.id === id ? { ...x, completed: !x.completed } : x);
                setList(currentDate, list);
                renderTasks();
                const el = taskListEl.querySelector(`[data-id="${CSS.escape(id)}"]`);
                if (el && el.classList.contains('done')) {
                    el.classList.add('just-done');
                    setTimeout(() => el.classList.remove('just-done'), 400);
                }
            }

            function deleteTask(id) {
                setList(currentDate, listFor(currentDate).filter((x) => x.id !== id));
                if (editingId === id) editingId = null;
                renderTasks();
                toast(t().deleted);
            }

            function moveTask(id, dir) {
                const list = listFor(currentDate).slice();
                const i = list.findIndex((x) => x.id === id);
                const j = i + dir;
                if (i < 0 || j < 0 || j >= list.length) return;
                const [item] = list.splice(i, 1);
                list.splice(j, 0, item);
                setList(currentDate, list);
                renderTasks();
            }

            function commitEdit(id, value) {
                const text = (value || '').trim();
                editingId = null;
                if (text) setList(currentDate, listFor(currentDate).map((x) => x.id === id ? { ...x, text } : x));
                renderTasks();
            }

            async function clearCompleted() {
                const done = listFor(currentDate).filter((x) => x.completed);
                if (!done.length) { toast(t().emptyCompleted); return; }
                const ok = await confirmDialog({ title: t().confirmClearDoneTitle, body: t().confirmClearDone(done.length), confirmLabel: t().del });
                if (!ok) return;
                setList(currentDate, listFor(currentDate).filter((x) => !x.completed));
                renderTasks();
                toast(t().deleted);
            }

            async function clearDay() {
                if (!listFor(currentDate).length) { toast(t().emptyAll); return; }
                const ok = await confirmDialog({ title: t().confirmClearAllTitle, body: t().confirmClearAll(isolate(formatLong(currentDate))), confirmLabel: t().del });
                if (!ok) return;
                setList(currentDate, []);
                renderTasks();
                toast(t().deleted);
            }

            async function signOut() {
                const ok = await confirmDialog({ title: t().confirmSignOutTitle, body: t().confirmSignOut, confirmLabel: t().signOut });
                if (!ok) return;
                localStorage.removeItem('userName');
                localStorage.removeItem('userEmail');
                localStorage.removeItem('userPicture');
                window.location.replace('index.html');
            }

            function setDate(iso) {
                if (!iso) return;
                editingId = null;
                currentDate = iso;
                currentFilter = 'all';
                renderAll();
            }

            /* ---------------- sheets ---------------- */
            function rowMenu(id) {
                const task = listFor(currentDate).find((x) => x.id === id);
                if (!task) return;
                const idx = listFor(currentDate).findIndex((x) => x.id === id);
                const total = listFor(currentDate).length;
                openSheet(t().rowMenu, `
                    <div class="sheet-group">
                        <button class="sheet-item" data-sheet="edit" data-id="${id}"><i class="fas fa-pen lead"></i><span class="grow">${escapeHtml(t().edit)}</span></button>
                        ${idx > 0 ? `<button class="sheet-item" data-sheet="up" data-id="${id}"><i class="fas fa-arrow-up lead"></i><span class="grow">${escapeHtml(t().moveUp)}</span></button>` : ''}
                        ${idx < total - 1 ? `<button class="sheet-item" data-sheet="down" data-id="${id}"><i class="fas fa-arrow-down lead"></i><span class="grow">${escapeHtml(t().moveDown)}</span></button>` : ''}
                    </div>
                    <div class="sheet-group">
                        <button class="sheet-item danger" data-sheet="delete" data-id="${id}"><i class="fas fa-trash-alt lead"></i><span class="grow">${escapeHtml(t().del)}</span></button>
                    </div>
                    <div class="sheet-group"><button class="sheet-item" data-sheet="close"><i class="fas fa-times lead"></i><span class="grow">${escapeHtml(t().cancel)}</span></button></div>
                `);
            }

            function mainMenu() {
                const notifOn = ('Notification' in window) && Notification.permission === 'granted';
                const dark = document.body.classList.contains('dark');
                openSheet(t().menuTitle, `
                    <div class="sheet-group">
                        <div class="sheet-label">${escapeHtml(t().reminders)}</div>
                        <div class="reminder-row">
                            <input type="time" id="sheetReminderTime" value="${reminderTime || ''}" aria-label="${escapeHtml(t().reminders)}" />
                            <button class="btn" data-sheet="reminder-save">${escapeHtml(t().reminderSave)}</button>
                            ${reminderTime ? `<button class="btn ghost" data-sheet="reminder-clear">${escapeHtml(t().reminderClear)}</button>` : ''}
                        </div>
                    </div>
                    <div class="sheet-group">
                        <button class="sheet-item" data-sheet="toggle-dark"><i class="fas fa-moon lead"></i><span class="grow">${escapeHtml(t().darkMode)}</span><span class="switch ${dark ? 'on' : ''}"></span></button>
                        <button class="sheet-item" data-sheet="toggle-notif"><i class="fas fa-bell lead"></i><span class="grow">${escapeHtml(t().notifications)}</span><span class="switch ${notifOn ? 'on' : ''}"></span></button>
                        <button class="sheet-item" data-sheet="toggle-lang"><i class="fas fa-globe lead"></i><span class="grow">${escapeHtml(t().language)}</span><span class="hint">${escapeHtml(t().languageValue)}</span></button>
                    </div>
                    <div class="sheet-group">
                        <button class="sheet-item" data-sheet="pdf"><i class="fas fa-file-pdf lead"></i><span class="grow">${escapeHtml(t().exportPdf)}</span></button>
                        <button class="sheet-item" data-sheet="install"><i class="fas fa-download lead"></i><span class="grow">${escapeHtml(t().install)}</span></button>
                    </div>
                    <div class="sheet-group">
                        <div class="sheet-label">${escapeHtml(t().dangerZone)}</div>
                        <button class="sheet-item danger" data-sheet="clear-done"><i class="fas fa-eraser lead"></i><span class="grow">${escapeHtml(t().clearDone)}</span></button>
                        <button class="sheet-item danger" data-sheet="clear-all"><i class="fas fa-trash lead"></i><span class="grow">${escapeHtml(t().clearAll)}</span></button>
                        <button class="sheet-item danger" data-sheet="signout"><i class="fas fa-sign-out-alt lead"></i><span class="grow">${escapeHtml(t().signOut)}</span></button>
                    </div>
                `);
            }

            /* ---------------- reminders ---------------- */
            function notify(title, body) {
                if ('Notification' in window && Notification.permission === 'granted') {
                    try {
                        if (navigator.serviceWorker && navigator.serviceWorker.controller) {
                            navigator.serviceWorker.controller.postMessage({ type: 'SHOW_NOTIFICATION', title, body, icon: './icon-192.png' });
                        } else {
                            new Notification(title, { body, icon: './icon-192.png' });
                        }
                        return;
                    } catch (e) { /* fall through to toast */ }
                }
                toast(title + ' — ' + body);
            }

            function fireReminder() {
                if (!reminderTime) return;
                const day = todayISO();
                if (lastReminderDate === day) return;
                const pending = listFor(day).filter((x) => !x.completed).length;
                notify(t().reminderNotifTitle, pending > 0 ? t().reminderNotifBody(pending) : t().reminderNotifNone);
                lastReminderDate = day;
                localStorage.setItem(KEY('lastReminderDate'), lastReminderDate);
            }

            function scheduleReminder() {
                if (reminderTimer) clearTimeout(reminderTimer);
                reminderTimer = null;
                if (!reminderTime) return;
                const now = new Date();
                const [h, m] = reminderTime.split(':').map(Number);
                const target = new Date(now);
                target.setHours(h, m, 0, 0);
                if (target <= now) target.setDate(target.getDate() + 1);
                reminderTimer = setTimeout(() => { fireReminder(); scheduleReminder(); }, Math.min(target - now, 2147483000));
            }

            function catchUpReminder() {
                if (!reminderTime || lastReminderDate === todayISO()) return;
                const now = new Date();
                const [h, m] = reminderTime.split(':').map(Number);
                const target = new Date(now);
                target.setHours(h, m, 0, 0);
                if (now >= target) fireReminder();
            }

            async function enableNotifications() {
                if (!('Notification' in window)) { toast(t().notifUnsupported, 'error'); return false; }
                if (Notification.permission === 'granted') { toast(t().notifOn); return true; }
                if (Notification.permission === 'denied') { toast(t().notifDenied, 'error'); return false; }
                const res = await Notification.requestPermission();
                if (res === 'granted') { toast(t().notifOn); return true; }
                toast(t().notifDenied, 'error');
                return false;
            }

            /* ---------------- theme / language ---------------- */
            function setDark(on) {
                document.body.classList.toggle('dark', on);
                localStorage.setItem('darkMode', on ? '1' : '0');
            }

            function applyLanguage() {
                const tr = t();
                document.documentElement.lang = currentLang;
                document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
                taskInput.placeholder = tr.placeholder;
                document.querySelectorAll('.seg').forEach((b) => {
                    const key = b.dataset.filter;
                    b.textContent = key === 'all' ? tr.all : key === 'active' ? tr.active : tr.completed;
                });
                document.querySelectorAll('.day-date, .day-hijri').forEach((el) => {
                    el.style.direction = currentLang === 'ar' ? 'rtl' : 'ltr';
                });
                $('moreBtn').title = tr.more;
                $('moreBtn').setAttribute('aria-label', tr.more);
                $('todayChip').textContent = tr.today;
                $('accountLabel').textContent = ACCOUNT_EMAIL || tr.localAccount;
                $('iosInstallBannerText').textContent = tr.iosInstall;
                $('notificationBannerText').textContent = tr.notifDenied;
                renderAll();
                tickClock();
            }

            /* ---------------- migration ---------------- */
            function migrateTo(target) {
                let moved = 0;
                Object.keys(tasksByDate).forEach((date) => {
                    if (date >= target) return;
                    const keep = [];
                    tasksByDate[date].forEach((task) => {
                        if (task.completed) { keep.push(task); return; }
                        if (!Array.isArray(tasksByDate[target])) tasksByDate[target] = [];
                        tasksByDate[target].push(task);
                        moved++;
                    });
                    tasksByDate[date] = keep;
                });
                if (moved) {
                    tasksByDate[target] = tasksByDate[target].slice()
                        .sort((a, b) => (a.order || 0) - (b.order || 0))
                        .map((x, i) => ({ ...x, order: i }));
                    saveTasks();
                }
                return moved;
            }

            function runDailyMigration(target) {
                if (localStorage.getItem(KEY('lastMigration')) === target) return 0;
                const moved = migrateTo(target);
                localStorage.setItem(KEY('lastMigration'), target);
                if (moved) toast(t().migrated(moved));
                return moved;
            }

            function checkDayChange() {
                const now = todayISO();
                if (now === todayStr) return;
                const wasOnToday = currentDate === todayStr;
                todayStr = now;
                runDailyMigration(todayStr);
                if (wasOnToday) setDate(todayStr); else renderDayHeader();
            }

            /* ---------------- events ---------------- */
            function bind() {
                $('moreBtn').addEventListener('click', mainMenu);
                $('prevDay').addEventListener('click', () => setDate(addDays(currentDate, -1)));
                $('nextDay').addEventListener('click', () => setDate(addDays(currentDate, 1)));
                $('dayMain').addEventListener('click', () => setDate(todayISO()));
                $('todayChip').addEventListener('click', () => setDate(todayISO()));
                dateSelector.addEventListener('change', (e) => setDate(e.target.value));

                $('addTaskBtn').addEventListener('click', addTask);
                taskInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') addTask(); });

                document.querySelectorAll('.seg').forEach((b) => b.addEventListener('click', () => {
                    currentFilter = b.dataset.filter;
                    renderFilters();
                    renderTasks();
                }));

                taskListEl.addEventListener('click', (e) => {
                    const row = e.target.closest('.task');
                    if (!row) return;
                    const id = row.dataset.id;
                    const act = e.target.closest('[data-act]');
                    const kind = act ? act.dataset.act : null;
                    if (kind === 'toggle') { toggleTask(id); return; }
                    if (kind === 'menu') { rowMenu(id); return; }
                    if (e.target.closest('.task-edit-input')) return;
                    if (kind === 'edit') { editingId = id; renderTasks(); }
                });

                taskListEl.addEventListener('keydown', (e) => {
                    if (!e.target.classList.contains('task-edit-input')) return;
                    const id = e.target.dataset.editId;
                    if (e.key === 'Enter') { e.preventDefault(); commitEdit(id, e.target.value); }
                    if (e.key === 'Escape') { e.preventDefault(); editingId = null; renderTasks(); }
                });

                taskListEl.addEventListener('focusout', (e) => {
                    if (!e.target.classList.contains('task-edit-input')) return;
                    const id = e.target.dataset.editId;
                    const value = e.target.value;
                    setTimeout(() => { if (editingId === id) commitEdit(id, value); }, 130);
                });

                sheetBody.addEventListener('click', async (e) => {
                    const item = e.target.closest('[data-sheet]');
                    if (!item) return;
                    const action = item.dataset.sheet;
                    const id = item.dataset.id;
                    if (action === 'close') { closeSheet(); return; }
                    if (action === 'edit') { closeSheet(); editingId = id; renderTasks(); return; }
                    if (action === 'up') { moveTask(id, -1); closeSheet(); return; }
                    if (action === 'down') { moveTask(id, 1); closeSheet(); return; }
                    if (action === 'delete') { closeSheet(); deleteTask(id); return; }
                    if (action === 'toggle-dark') { setDark(!document.body.classList.contains('dark')); mainMenu(); return; }
                    if (action === 'toggle-lang') {
                        currentLang = currentLang === 'ar' ? 'en' : 'ar';
                        localStorage.setItem('language', currentLang);
                        applyLanguage();
                        mainMenu();
                        return;
                    }
                    if (action === 'toggle-notif') { await enableNotifications(); mainMenu(); return; }
                    if (action === 'reminder-save') {
                        const value = ($('sheetReminderTime') || {}).value;
                        if (!value) { toast(t().reminderCleared); return; }
                        reminderTime = value;
                        localStorage.setItem(KEY('reminderTime'), reminderTime);
                        localStorage.removeItem(KEY('lastReminderDate'));
                        lastReminderDate = null;
                        scheduleReminder();
                        renderSummary();
                        toast(t().reminderSaved(reminderTime));
                        closeSheet();
                        return;
                    }
                    if (action === 'reminder-clear') {
                        reminderTime = null;
                        localStorage.removeItem(KEY('reminderTime'));
                        localStorage.removeItem(KEY('lastReminderDate'));
                        lastReminderDate = null;
                        if (reminderTimer) clearTimeout(reminderTimer);
                        renderSummary();
                        toast(t().reminderCleared);
                        closeSheet();
                        return;
                    }
                    if (action === 'pdf') { closeSheet(); setTimeout(() => window.print(), 200); return; }
                    if (action === 'install') {
                        if (!deferredPrompt) { toast(t().installHint); return; }
                        deferredPrompt.prompt();
                        const choice = await deferredPrompt.userChoice;
                        deferredPrompt = null;
                        closeSheet();
                        if (choice.outcome === 'accepted') toast(t().saved);
                        return;
                    }
                    if (action === 'clear-done') { closeSheet(); clearCompleted(); return; }
                    if (action === 'clear-all') { closeSheet(); clearDay(); return; }
                    if (action === 'signout') { closeSheet(); signOut(); return; }
                });

                sheetBackdrop.addEventListener('click', (e) => { if (e.target === sheetBackdrop) closeSheet(); });
                $('dialogConfirm').addEventListener('click', () => closeDialog(true));
                $('dialogCancel').addEventListener('click', () => closeDialog(false));
                dialogBackdrop.addEventListener('click', (e) => { if (e.target === dialogBackdrop) closeDialog(false); });
                document.addEventListener('keydown', (e) => {
                    if (e.key !== 'Escape') return;
                    if (dialogBackdrop.classList.contains('open')) { closeDialog(false); return; }
                    if (sheetBackdrop.classList.contains('open')) closeSheet();
                });

                document.addEventListener('visibilitychange', () => {
                    if (document.visibilityState !== 'visible') return;
                    checkDayChange();
                    catchUpReminder();
                    scheduleReminder();
                    tickClock();
                });
            }

            function setupPWA() {
                window.addEventListener('beforeinstallprompt', (e) => {
                    e.preventDefault();
                    deferredPrompt = e;
                });
                window.addEventListener('appinstalled', () => { deferredPrompt = null; });
                const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
                const standalone = window.navigator.standalone === true || window.matchMedia('(display-mode: standalone)').matches;
                if (isIOS && !standalone) {
                    $('iosInstallBanner').classList.add('visible');
                    $('banners').classList.add('has-any');
                }
                /* preview pages do not register the service worker */
            }

            /* ---------------- boot ---------------- */
            function init() {
                const page = window.location.pathname.split('/').pop() || '';
                if (!ACCOUNT_NAME && page !== 'index.html' && page !== '') {
                    window.location.replace('index.html');
                    return;
                }

                /* tasks: current key, then a one-time import of older storage */
                let stored = readJSON(KEY('tasks'), null);
                if (!stored) {
                    let source = readJSON('multiDayTasks', null);
                    if (!source && ACCOUNT_KEY !== 'local') {
                        const others = Object.keys(localStorage).filter(
                            (k) => /^tm:.+:tasks$/.test(k) && k !== KEY('tasks') && k !== 'tm:local:tasks'
                        );
                        if (!others.length) source = readJSON('tm:local:tasks', null);
                    }
                    if (source && typeof source === 'object') {
                        stored = source;
                        writeJSON(KEY('tasks'), stored);
                        localStorage.removeItem('multiDayTasks');
                        if (ACCOUNT_KEY !== 'local') localStorage.removeItem('tm:local:tasks');
                    }
                }
                tasksByDate = (stored && typeof stored === 'object') ? stored : {};

                /* reminder: current key, then the old global keys */
                if (!localStorage.getItem(KEY('reminderTime'))) {
                    const legacy = localStorage.getItem('reminderTime');
                    if (legacy) {
                        localStorage.setItem(KEY('reminderTime'), legacy);
                        const legacyLast = localStorage.getItem('lastReminderDate');
                        if (legacyLast) localStorage.setItem(KEY('lastReminderDate'), legacyLast);
                        localStorage.removeItem('reminderTime');
                        localStorage.removeItem('lastReminderDate');
                    }
                }
                reminderTime = localStorage.getItem(KEY('reminderTime')) || null;
                lastReminderDate = localStorage.getItem(KEY('lastReminderDate')) || null;

                todayStr = todayISO();
                currentDate = todayStr;
                listFor(currentDate);

                setDark(localStorage.getItem('darkMode') === '1');
                applyLanguage();
                bind();
                setupPWA();

                if (!isTestMode && 'Notification' in window && Notification.permission === 'denied') {
                    $('notificationBanner').classList.add('visible');
                    $('banners').classList.add('has-any');
                }

                runDailyMigration(todayStr);
                scheduleReminder();
                setTimeout(catchUpReminder, 1200);
                tickClock();
                clockTimer = setInterval(tickClock, 30000);
                dayTimer = setInterval(checkDayChange, 30000);

                taskInput.focus();
            }

            window.addEventListener('beforeunload', () => {
                if (clockTimer) clearInterval(clockTimer);
                if (dayTimer) clearInterval(dayTimer);
                if (reminderTimer) clearTimeout(reminderTimer);
            });

            init();
        })();
