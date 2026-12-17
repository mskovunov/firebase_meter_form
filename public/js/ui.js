// js/ui.js

export const translations = {
    ru: {
        subtitle: "Система мониторинга", loading: "Загрузка...", wait: "Ожидание данных", 
        powerOn: "СВЕТ ЕСТЬ", powerReserve: "РЕЗЕРВ", powerOff: "СВЕТА НЕТ", subOn: "Городская сеть, инвертор на холостом ходу", subReserve: "Городской сети нет, работа от АКБ", subReserveGrid: "Городская сеть есть. Дом ещё от АКБ", subOff: "Нет сети и резерв не работает",
        runtimeTitle: "Запас LiFePO4", runtimeWait: "Считаю по сегодняшнему расходу...", runtimeNote: "Сегодня {today} кВт·ч из {capacity} · сейчас {power} Вт · осталось ≈ {time}",
        runtimeCharge: "ЗАРЯДКА", runtimeDischarge: "РАЗРЯД", runtimeIdle: "ПОКОЙ", runtimeNoLink: "НЕТ ДАННЫХ", unitW: "Вт",
        runtimeLeft: "≈ {time}",
        runtimeLevelNote: "{kwh} кВт·ч из {capacity}",
        runtimeChargeNote: "Зарядки берут {power} Вт из линии щитка · {volt} В · {amp} А. Процент на клеммах розетка не измеряет.",
        runtimeIdleNote: "Линия есть, зарядки почти не потребляют.",
        runtimeNoLinkNote: "Жду показания розетки ecoFlow.",
        voltLabel: "Напряжение", powerLabel: "Мощность", 
        battery: "Заряд АКБ 18650", event: "Событие", history: "История событий", updated: "Обновлено", error: "Ошибка доступа", noData: "Нет данных", 
        lastOn: "Посл. ВКЛ", lastOff: "Посл. ВЫКЛ", mHome: "Главная", mMonitoring: "Энергомониторинг", mCharge: "Зарядка LiFePO", mGraphs: "Графики", mSettings: "Настройки", mAbout: "О системе",
        chargeWait: "ОЖИДАНИЕ", chargeOn: "ЗАРЯДКА", chargeIdle: "ПРОСТОЙ", chargeOff: "РОЗЕТКА ВЫКЛ", chargeStale: "НЕТ СВЯЗИ",
        chargeSubWait: "Розетка ecoFlow ещё не прислала показания",
        chargeSubOn: "Обе зарядки потребляют ток из линии щитка",
        chargeSubIdle: "Линия под напряжением, зарядки почти не потребляют",
        chargeSubOff: "Розетка разомкнута",
        chargeSubStale: "Свежих показаний розетки нет",
        chargeVoltage: "Напряжение линии", chargeCurrent: "Ток", chargePower: "Мощность", chargeEnergy: "Энергия",
        chargeNote: "Две зарядки, 25 А и 20 А, включены в одну розетку на линии щитка. Напряжение, ток и мощность — это сеть 230 В, не клеммы АКБ. Энергия — счётчик самой розетки в кВт·ч с последнего сброса, сайт его не вычисляет.",
        chargeUpdated: "Обновлено", chargeWaiting: "Ожидание данных...",
        socTitle: "Ориентировочный остаток",
        socWait: "Считаю показания розетки и счётчика...",
        socNoPlug: "Показаний розетки ещё мало, заряд по ним не посчитать.",
        socShift: "сдвиг {sign}{kwh} кВт·ч",
        socKnownValue: "{pct}%",
        socRange: "{low}–{high}%",
        socBody: "С {from} в зарядки пришло {acIn} кВт·ч из линии, в АКБ из них около {batIn} кВт·ч. За то же время резерв забрал из АКБ около {batOut} кВт·ч.",
        socSpan: "Где именно остаток, неизвестно: от {low}% до {high}% ёмкости {cap} кВт·ч. 100% ставится, когда мощность пропадает, а напряжение линии остаётся. Пока такого момента нет. Сдвиг уровня {shift} кВт·ч — это {pct}% ёмкости.",
        socFull: "100% взято в {when}: розетка перестала отдавать мощность, напряжение линии осталось.",
        socAfter: "После этого в АКБ вошло около {batIn} кВт·ч, резерв забрал около {batOut} кВт·ч. Сейчас около {kwh} кВт·ч из {cap}.",
        socSession: "Этот резерв с {when}: на старте было {start} кВт·ч, счётчик снял {used} кВт·ч.",
        socKnown: "Остаток сошёлся около {kwh} кВт·ч из {cap}: расчёт от пустой и от полной батареи пришёл в одну точку.",
        socWeek: "За 7 дней резерв забрал из АКБ около {week} кВт·ч — это {cycles} ёмкости. Зарядки за эти дни есть в расчёте только с момента, когда розетка появилась на сайте.",
        socFoot: "КПД зарядок принят 85%. Расход резерва — ватт-часы счётчика от уровня на момент перехода на резерв. Паузы дольше 15 минут не учитываются. Это не замер на клеммах АКБ.", 
        gTitle: "График заряда/разряда АКБ", gLifepoTitle: "Зарядка LiFePO4, кВт·ч по дням", gStatsTitle: "Наличие света (часы по дням)", statOn: "Свет есть", statReserve: "Резерв", statOff: "Света нет", statUnknown: "Нет данных", hShort: "ч", mShort: "мин",
        linkOnline: "Связь с платой есть", linkStale: "Нет связи с платой", linkOffline: "В браузере нет интернета", linkWait: "Жду первые показания", 
        dataInfo: "Данные за последние 7 дней",
        monVoltage: "Напряжение", monPower: "Мощность", monEnergy: "Счетчик", monDaily: "Сегодня",
        btnDay: "День", btnWeek: "Неделя", btnMonth: "Месяц",
        cVoltage: "Напряжение (V)", cPower: "Мощность (W)", cDaily: "За сегодня (kWh)",
        cEnergyDay: "Потребление по дням (kWh)", cEnergyWeek: "Потребление по неделям (kWh)", cEnergyMonth: "Потребление по месяцам (kWh)",
        stTitle: "Интервал обновления", stDesc: "Как часто устройство отправляет данные (сек).", 
        btnSave: "Сохранить", stInfo: "Изменения вступят в силу после следующего сеанса связи.",
        msgSaved: "Сохранено успешно!", msgError: "Ошибка сохранения",
        monLogsTitle: "Системные логи", 
        lblReason: "Причина:",
        stPzemTitle: "Интервал счетчика", stPzemDesc: "Как часто отправляются данные напряжения и мощности (сек).", 
        btnSavePzem: "Сохранить", stPzemInfo: "Изменения вступят в силу после следующего сеанса связи.",
        stBatteryTitle: "Ёмкость АКБ 12В", stBatteryDesc: "Суммарная ёмкость всех батарей 12 В, кВт·ч.",
        btnSaveBattery: "Сохранить", stBatteryInfo: "Оценка запаса на главной пересчитывается сразу.",
        stPlugTitle: "Розетка зарядки", stPlugDesc: "Как часто опрашивать розетку ecoFlow и по какому адресу в сети.",
        btnSavePlug: "Сохранить", stPlugInfo: "Плата применит адрес и интервал со следующего опроса.",
        aboutTitle: "О системе",
        aboutUpdates: "Последние версии",
        aboutParagraphs: [
            "Сайт показывает дом: есть ли свет на выходе инвертора, ориентировочный остаток аккумуляторов LiFePO4 12 В и работу их зарядки.",
            "ESP32 стоит на выходе инвертора вместе со счётчиком PZEM-004T. Розетка ecoFlow стоит на линии щитка и питает зарядки 25 А и 20 А. Аккумулятор 18650 на плате питает саму плату, это не запас 12 В.",
            "Показания уходят в Firebase, пока плата на связи. Значок в шапке зелёный, если свежий пакет пришёл за последние 3 минуты."
        ],
        aboutReleases: [
            { version: "2.1712.2345", notes: [
                "Повторный заход в графики показывает готовый график сразу, без мигания «Нет данных» и без повторного чтения недели событий.",
                "Браузер больше не держит старую главную страницу до часа после обновления сайта."
            ]},
            { version: "2.1712.2337", notes: [
                "Графики берут показания счётчика за неделю у того же запроса, что и оценка запаса LiFePO4. Повторный заход в графики больше не перечитывает их заново."
            ]},
            { version: "2.1712.2331", notes: [
                "Главная открывается быстрее и читает меньше данных. Запас LiFePO4 за неделю пересчитывается полностью не чаще раза в 6 часов, между пересчётами дочитываются только новые показания."
            ]},
            { version: "2.1712.2310", notes: [
                "Журнал событий и системные логи показывают данные как текст. Запись в базе больше не может подменить разметку страницы."
            ]},
            { version: "2.1412.1510", notes: [
                "Главная снова пересчитывает запас LiFePO4 за неделю при открытии. Не нужно заходить в раздел зарядки, чтобы процент совпал."
            ]},
            { version: "2.0712.2255", notes: [
                "Запас LiFePO4 на резерве считается от уровня в момент перехода. Из него вычитаются ватт-часы счётчика за этот резерв, включая паузы до 15 минут."
            ]},
            { version: "2.0312.2144", notes: [
                "Главная больше не перескакивает пропущенные пакеты. Последние выключение и включение света пересчитываются по смене сети и резерва."
            ]},
            { version: "2.2711.1245", notes: [
                "Время выключения света больше не сдвигается по последним 30 проверкам. Остаётся момент, когда плата зафиксировала отключение."
            ]},
            { version: "2.2411.2149", notes: [
                "Последнее включение света — это переход в «Свет есть». Возврат напряжения на инверторе, пока дом на резерве, включением не считается."
            ]}
        ]
    },
    uk: {
        subtitle: "Система моніторингу", loading: "Завантаження...", wait: "Очікування даних", 
        powerOn: "СВІТЛО Є", powerReserve: "РЕЗЕРВ", powerOff: "СВІТЛА НЕМАЄ", subOn: "Міська мережа, інвертор на холостому ходу", subReserve: "Міської мережі немає, робота від АКБ", subReserveGrid: "Міська мережа є. Дім ще від АКБ", subOff: "Немає мережі і резерв не працює",
        runtimeTitle: "Запас LiFePO4", runtimeWait: "Рахую за сьогоднішнім споживанням...", runtimeNote: "Сьогодні {today} кВт·год із {capacity} · зараз {power} Вт · залишилось ≈ {time}",
        runtimeCharge: "ЗАРЯДКА", runtimeDischarge: "РОЗРЯД", runtimeIdle: "СПОКІЙ", runtimeNoLink: "НЕМАЄ ДАНИХ", unitW: "Вт",
        runtimeLeft: "≈ {time}",
        runtimeLevelNote: "{kwh} кВт·год із {capacity}",
        runtimeChargeNote: "Зарядки беруть {power} Вт з лінії щитка · {volt} В · {amp} А. Відсоток на клемах розетка не вимірює.",
        runtimeIdleNote: "Лінія є, зарядки майже не споживають.",
        runtimeNoLinkNote: "Чекаю на покази розетки ecoFlow.",
        voltLabel: "Напруга", powerLabel: "Потужність", 
        battery: "Заряд АКБ 18650", event: "Подія", history: "Історія подій", updated: "Оновлено", error: "Помилка доступу", noData: "Немає даних", 
        lastOn: "Ост. УВІМК", lastOff: "Ост. ВИМК", mHome: "Головна", mMonitoring: "Енергомоніторинг", mCharge: "Зарядка LiFePO", mGraphs: "Графіки", mSettings: "Налаштування", mAbout: "Про систему",
        chargeWait: "ОЧІКУВАННЯ", chargeOn: "ЗАРЯДКА", chargeIdle: "ПРОСТІЙ", chargeOff: "РОЗЕТКА ВИМК", chargeStale: "НЕМАЄ ЗВ'ЯЗКУ",
        chargeSubWait: "Розетка ecoFlow ще не надіслала показів",
        chargeSubOn: "Обидві зарядки беруть струм з лінії щитка",
        chargeSubIdle: "Лінія під напругою, зарядки майже не споживають",
        chargeSubOff: "Розетка розімкнена",
        chargeSubStale: "Свіжих показів розетки немає",
        chargeVoltage: "Напруга лінії", chargeCurrent: "Струм", chargePower: "Потужність", chargeEnergy: "Енергія",
        chargeNote: "Дві зарядки, 25 А і 20 А, включені в одну розетку на лінії щитка. Напруга, струм і потужність — це мережа 230 В, не клеми АКБ. Енергія — лічильник самої розетки в кВт·год з останнього скидання, сайт його не рахує.",
        chargeUpdated: "Оновлено", chargeWaiting: "Очікування даних...",
        socTitle: "Орієнтовний залишок",
        socWait: "Рахую покази розетки і лічильника...",
        socNoPlug: "Показів розетки ще мало, заряд по них не порахувати.",
        socShift: "зсув {sign}{kwh} кВт·год",
        socKnownValue: "{pct}%",
        socRange: "{low}–{high}%",
        socBody: "З {from} у зарядки прийшло {acIn} кВт·год з лінії, в АКБ із них близько {batIn} кВт·год. За той самий час резерв забрав з АКБ близько {batOut} кВт·год.",
        socSpan: "Де саме залишок, невідомо: від {low}% до {high}% ємності {cap} кВт·год. 100% ставиться, коли потужність зникає, а напруга лінії лишається. Поки такого моменту немає. Зсув рівня {shift} кВт·год — це {pct}% ємності.",
        socFull: "100% взято о {when}: розетка перестала віддавати потужність, напруга лінії лишилась.",
        socAfter: "Після цього в АКБ увійшло близько {batIn} кВт·год, резерв забрав близько {batOut} кВт·год. Зараз близько {kwh} кВт·год із {cap}.",
        socSession: "Цей резерв з {when}: на старті було {start} кВт·год, лічильник зняв {used} кВт·год.",
        socKnown: "Залишок зійшовся близько {kwh} кВт·год із {cap}: розрахунок від порожньої і від повної батареї прийшов в одну точку.",
        socWeek: "За 7 днів резерв забрав з АКБ близько {week} кВт·год — це {cycles} ємності. Зарядки за ці дні є в розрахунку лише з моменту, коли розетка з'явилась на сайті.",
        socFoot: "ККД зарядок прийнято 85%. Витрата резерву — ват-години лічильника від рівня на момент переходу на резерв. Паузи довше 15 хвилин не враховуються. Це не вимір на клемах АКБ.", 
        gTitle: "Графік заряду/розряду АКБ", gLifepoTitle: "Зарядка LiFePO4, кВт·год по днях", gStatsTitle: "Наявність світла (години по днях)", statOn: "Світло є", statReserve: "Резерв", statOff: "Світла немає", statUnknown: "Немає даних", hShort: "год", mShort: "хв",
        linkOnline: "Зв'язок з платою є", linkStale: "Немає зв'язку з платою", linkOffline: "У браузері немає інтернету", linkWait: "Чекаю перші покази", 
        dataInfo: "Дані за останні 7 днів",
        monVoltage: "Напруга", monPower: "Потужність", monEnergy: "Лічильник", monDaily: "Сьогодні",
        btnDay: "День", btnWeek: "Тиждень", btnMonth: "Місяць",
        cVoltage: "Напруга (V)", cPower: "Потужність (W)", cDaily: "За сьогодні (kWh)",
        cEnergyDay: "Споживання по днях (kWh)", cEnergyWeek: "Споживання по тижнях (kWh)", cEnergyMonth: "Споживання по місяцях (kWh)",
        stTitle: "Інтервал оновлення", stDesc: "Як часто пристрій надсилає дані (сек).", 
        btnSave: "Зберегти", stInfo: "Зміни набудуть чинності після наступного сеансу зв'язку.",
        msgSaved: "Збережено успішно!", msgError: "Помилка збереження",
        monLogsTitle: "Системні логи", 
        lblReason: "Причина:",
        stPzemTitle: "Інтервал лічильника", stPzemDesc: "Як часто надсилаються дані напруги та потужності (сек).", 
        btnSavePzem: "Зберегти", stPzemInfo: "Зміни набудуть чинності після наступного сеансу зв'язку.",
        stBatteryTitle: "Ємність АКБ 12В", stBatteryDesc: "Сумарна ємність усіх батарей 12 В, кВт·год.",
        btnSaveBattery: "Зберегти", stBatteryInfo: "Оцінка запасу на головній перераховується одразу.",
        stPlugTitle: "Розетка зарядки", stPlugDesc: "Як часто опитувати розетку ecoFlow і за якою адресою в мережі.",
        btnSavePlug: "Зберегти", stPlugInfo: "Плата застосує адресу та інтервал з наступного опитування.",
        aboutTitle: "Про систему",
        aboutUpdates: "Останні версії",
        aboutParagraphs: [
            "Сайт показує дім: чи є світло на виході інвертора, орієнтовний залишок акумуляторів LiFePO4 12 В і роботу їхньої зарядки.",
            "ESP32 стоїть на виході інвертора разом із лічильником PZEM-004T. Розетка ecoFlow стоїть на лінії щитка і живить зарядки 25 А та 20 А. Акумулятор 18650 на платі живить саму плату, це не запас 12 В.",
            "Покази йдуть у Firebase, поки плата на зв'язку. Значок у шапці зелений, якщо свіжий пакет прийшов за останні 3 хвилини."
        ],
        aboutReleases: [
            { version: "2.1712.2345", notes: [
                "Повторний захід у графіки одразу показує готовий графік, без миготіння «Немає даних» і без повторного читання тижня подій.",
                "Браузер більше не тримає стару головну сторінку до години після оновлення сайту."
            ]},
            { version: "2.1712.2337", notes: [
                "Графіки беруть покази лічильника за тиждень з того самого запиту, що й оцінка запасу LiFePO4. Повторний захід у графіки більше не перечитує їх заново."
            ]},
            { version: "2.1712.2331", notes: [
                "Головна відкривається швидше і читає менше даних. Запас LiFePO4 за тиждень перераховується повністю не частіше ніж раз на 6 годин, між перерахунками дочитуються лише нові покази."
            ]},
            { version: "2.1712.2310", notes: [
                "Журнал подій і системні логи показують дані як текст. Запис у базі більше не може підмінити розмітку сторінки."
            ]},
            { version: "2.1412.1510", notes: [
                "Головна знову перераховує запас LiFePO4 за тиждень при відкритті. Не треба заходити в розділ зарядки, щоб відсоток збігся."
            ]},
            { version: "2.0712.2255", notes: [
                "Запас LiFePO4 на резерві рахується від рівня в момент переходу. З нього віднімаються ват-години лічильника за цей резерв, включно з паузами до 15 хвилин."
            ]},
            { version: "2.0312.2144", notes: [
                "Головна більше не перестрибує пропущені пакети. Останні вимкнення і увімкнення світла перераховуються за зміною мережі і резерву."
            ]},
            { version: "2.2711.1245", notes: [
                "Час вимкнення світла більше не зсувається за останніми 30 перевірками. Лишається момент, коли плата зафіксувала вимкнення."
            ]},
            { version: "2.2411.2149", notes: [
                "Останнє увімкнення світла — це перехід у «Світло є». Повернення напруги на інверторі, поки дім на резерві, увімкненням не вважається."
            ]}
        ]
    },
    en: {
        subtitle: "Monitoring System", loading: "Loading...", wait: "Waiting for data", 
        powerOn: "GRID POWER", powerReserve: "BACKUP", powerOff: "NO POWER", subOn: "City grid present, inverter idling", subReserve: "City grid is down, running on the battery", subReserveGrid: "City grid is up. The house is still on the battery", subOff: "No grid and the backup is off",
        runtimeTitle: "LiFePO4 reserve", runtimeWait: "Calculating from today's use...", runtimeNote: "Today {today} kWh of {capacity} · now {power} W · about {time} left",
        runtimeCharge: "CHARGING", runtimeDischarge: "DISCHARGING", runtimeIdle: "IDLE", runtimeNoLink: "NO DATA", unitW: "W",
        runtimeLeft: "≈ {time}",
        runtimeLevelNote: "{kwh} kWh of {capacity}",
        runtimeChargeNote: "The chargers draw {power} W from the panel line · {volt} V · {amp} A. The plug does not measure cell percent.",
        runtimeIdleNote: "The line is live and the chargers are drawing almost nothing.",
        runtimeNoLinkNote: "Waiting for the ecoFlow plug.",
        voltLabel: "Voltage", powerLabel: "Power", 
        battery: "18650 battery", event: "Event", history: "Event History", updated: "Updated", error: "Access Error", noData: "No Data", 
        lastOn: "Last ON", lastOff: "Last OFF", mHome: "Home", mMonitoring: "Energy Monitor", mCharge: "LiFePO charging", mGraphs: "Charts", mSettings: "Settings", mAbout: "About",
        chargeWait: "WAITING", chargeOn: "CHARGING", chargeIdle: "IDLE", chargeOff: "PLUG OFF", chargeStale: "NO LINK",
        chargeSubWait: "The ecoFlow plug has not reported yet",
        chargeSubOn: "Both chargers are drawing from the panel line",
        chargeSubIdle: "The line is live, the chargers are drawing almost nothing",
        chargeSubOff: "The plug is off",
        chargeSubStale: "No fresh reading from the plug",
        chargeVoltage: "Line voltage", chargeCurrent: "Current", chargePower: "Power", chargeEnergy: "Energy",
        chargeNote: "Two chargers, 25 A and 20 A, share one plug on the panel line. Voltage, current and power are the 230 V mains, not the battery terminals. Energy is the plug's own kWh counter since its last reset; the site does not calculate it.",
        chargeUpdated: "Updated", chargeWaiting: "Waiting for data...",
        socTitle: "Approximate reserve",
        socWait: "Reading the plug and the meter...",
        socNoPlug: "There are not enough plug readings yet to count the charge.",
        socShift: "shift {sign}{kwh} kWh",
        socKnownValue: "{pct}%",
        socRange: "{low}–{high}%",
        socBody: "Since {from} the chargers took {acIn} kWh from the line, about {batIn} kWh of that reached the battery. Over the same time the backup drew about {batOut} kWh from the battery.",
        socSpan: "The reserve itself is unknown: somewhere from {low}% to {high}% of the {cap} kWh capacity. 100% is set when the power drops and the line voltage stays. That moment has not happened yet. The level moved {shift} kWh, {pct}% of capacity.",
        socFull: "100% was taken at {when}: the plug stopped delivering power and the line voltage remained.",
        socAfter: "After that about {batIn} kWh went into the battery and the backup drew about {batOut} kWh. About {kwh} kWh of {cap} remains.",
        socSession: "This backup started at {when} from {start} kWh, and the meter has used {used} kWh.",
        socKnown: "The reserve converged near {kwh} kWh of {cap}: counting from empty and from full met at one point.",
        socWeek: "Over 7 days the backup drew about {week} kWh from the battery — {cycles} of its capacity. Charging in that period is included only from the moment the plug appeared on the site.",
        socFoot: "Charger efficiency is taken as 85%. Backup use is the meter watt-hours since the level at the switch to backup. Gaps longer than 15 minutes are skipped. This is not a measurement at the battery terminals.", 
        gTitle: "Battery Charge/Discharge Chart", gLifepoTitle: "LiFePO4 charging, kWh per day", gStatsTitle: "Power Availability (Hours/Day)", statOn: "Grid power", statReserve: "Backup", statOff: "No power", statUnknown: "No data", hShort: "h", mShort: "m",
        linkOnline: "Board is online", linkStale: "No link to the board", linkOffline: "This browser is offline", linkWait: "Waiting for the first reading", 
        dataInfo: "Data for the last 7 days",
        monVoltage: "Voltage", monPower: "Power", monEnergy: "Meter", monDaily: "Today",
        btnDay: "Day", btnWeek: "Week", btnMonth: "Month",
        cVoltage: "Voltage (V)", cPower: "Power (W)", cDaily: "Today (kWh)",
        cEnergyDay: "Consumption by day (kWh)", cEnergyWeek: "Consumption by week (kWh)", cEnergyMonth: "Consumption by month (kWh)",
        stTitle: "Update Interval", stDesc: "How often the device sends data (sec).", 
        btnSave: "Save", stInfo: "Changes will take effect after the next device connection.",
        msgSaved: "Saved successfully!", msgError: "Error saving",
        monLogsTitle: "System Logs", 
        lblReason: "Reason:",
        stPzemTitle: "Meter Interval", stPzemDesc: "How often voltage and power data is sent (sec).", 
        btnSavePzem: "Save", stPzemInfo: "Changes will take effect after the next connection.",
        stBatteryTitle: "12V battery capacity", stBatteryDesc: "Total capacity of all 12V batteries, kWh.",
        btnSaveBattery: "Save", stBatteryInfo: "The home estimate updates immediately.",
        stPlugTitle: "Charging plug", stPlugDesc: "How often to poll the ecoFlow plug, and its address on the network.",
        btnSavePlug: "Save", stPlugInfo: "The board applies the address and interval on the next poll.",
        aboutTitle: "About",
        aboutUpdates: "Recent versions",
        aboutParagraphs: [
            "The site shows the house: whether the inverter output has power, an approximate reserve of the 12 V LiFePO4 batteries, and how their charging is going.",
            "The ESP32 sits on the inverter output with a PZEM-004T meter. The ecoFlow plug is on the panel line and feeds the 25 A and 20 A chargers. The 18650 on the board powers the board itself, not the 12 V reserve.",
            "Readings go to Firebase while the board is online. The header icon is green when a fresh packet arrived within the last 3 minutes."
        ],
        aboutReleases: [
            { version: "2.1712.2345", notes: [
                "Opening the charts again shows the finished chart at once, without a flash of \"No data\" and without rereading the week of events.",
                "The browser no longer keeps the old home page for up to an hour after a site update."
            ]},
            { version: "2.1712.2337", notes: [
                "Charts take the week of meter readings from the same query as the LiFePO4 reserve estimate. Opening the charts again no longer rereads them."
            ]},
            { version: "2.1712.2331", notes: [
                "Home opens faster and reads less data. The weekly LiFePO4 reserve is fully recomputed at most once every 6 hours; in between only new readings are read."
            ]},
            { version: "2.1712.2310", notes: [
                "The event history and system logs show their data as text. A database entry can no longer change the page markup."
            ]},
            { version: "2.1412.1510", notes: [
                "Home recomputes the LiFePO4 reserve from the week on open. You no longer need to open the charge page for the percent to match."
            ]},
            { version: "2.0712.2255", notes: [
                "The LiFePO4 reserve on backup starts from the level at the switch. Meter watt-hours for that stretch are subtracted, including gaps up to 15 minutes."
            ]},
            { version: "2.0312.2144", notes: [
                "Home no longer skips missed meter packets. The last light off and on are recomputed from the change between grid and backup."
            ]},
            { version: "2.2711.1245", notes: [
                "The light-off time no longer slides forward with the last 30 checks. It stays at the moment the board recorded the outage."
            ]},
            { version: "2.2411.2149", notes: [
                "The last light-on time is the change to grid power. Inverter voltage returning while the house is still on backup does not count as light on."
            ]}
        ]
    }
};

export function initUI(config) {
    // Setup Navigation
    const navs = ['home', 'monitoring', 'charge', 'graphs', 'settings', 'about'];
    navs.forEach(view => {
        const navEl = document.getElementById(`nav-${view}`);
        if(navEl) {
            navEl.addEventListener('click', () => config.onViewChange(view));
        }
    });
    document.getElementById('header-title-block').addEventListener('click', () => config.onViewChange('home'));

    // Sidebar
    const toggleMenu = (show) => {
        const sidebar = document.getElementById('sidebar');
        const menuOverlay = document.getElementById('menu-overlay');
        if (show) {
            menuOverlay.classList.remove('hidden');
            setTimeout(() => { menuOverlay.classList.remove('opacity-0'); sidebar.classList.remove('-translate-x-full'); }, 10);
        } else {
            sidebar.classList.add('-translate-x-full'); menuOverlay.classList.add('opacity-0');
            setTimeout(() => { menuOverlay.classList.add('hidden'); }, 300);
        }
    };
    document.getElementById('open-menu-btn').addEventListener('click', () => toggleMenu(true));
    document.getElementById('close-menu-btn').addEventListener('click', () => toggleMenu(false));
    document.getElementById('menu-overlay').addEventListener('click', () => toggleMenu(false));

    // Theme & Language
    document.getElementById("theme-toggle").addEventListener("click", () => {
        const isDark = document.documentElement.classList.toggle("dark");
        localStorage.theme = isDark ? "dark" : "light";
        updateThemeIcon();
        config.onThemeChange();
    });
    
    document.getElementById("lang-select").addEventListener("change", (e) => {
        config.onLangChange(e.target.value);
    });

    // Initial Setup
    updateThemeIcon();
    
    // Accordion Logic (Global wrapper)
    window.toggleGraph = (contentId, iconId) => {
        const content = document.getElementById(contentId);
        const icon = document.getElementById(iconId);
        if (content.classList.contains('collapsed')) {
            content.classList.remove('collapsed');
            icon.classList.remove('collapsed');
        } else {
            content.classList.add('collapsed');
            icon.classList.add('collapsed');
        }
    };
}

export function showView(viewName) {
    const views = ['home', 'monitoring', 'charge', 'graphs', 'settings', 'about'];

    views.forEach(v => {
        const el = document.getElementById(`view-${v}`);
        if (el) {
            if (v === viewName) {
                el.classList.remove('hidden');
                setTimeout(() => el.classList.remove('opacity-0'), 10);
                el.classList.add('flex');
            } else {
                el.classList.add('hidden', 'opacity-0');
                el.classList.remove('flex');
            }
        }
    });

    const activeClasses = ['bg-blue-50', 'dark:bg-blue-900/20', 'text-blue-600', 'dark:text-blue-400'];
    const inactiveClasses = ['text-gray-700', 'dark:text-gray-200', 'hover:bg-gray-100', 'dark:hover:bg-gray-800'];

    views.forEach(v => {
        const btn = document.getElementById(`nav-${v}`);
        if (btn) {
            if (v === viewName) {
                btn.classList.add(...activeClasses);
                btn.classList.remove(...inactiveClasses);
            } else {
                btn.classList.remove(...activeClasses);
                btn.classList.add(...inactiveClasses);
            }
        }
    });

    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('menu-overlay');
    if (sidebar && !sidebar.classList.contains('-translate-x-full')) {
        sidebar.classList.add('-translate-x-full');
        overlay.classList.add('hidden', 'opacity-0');
    }
}

export function applyLanguage(lang) {
    const t = translations[lang];
    document.getElementById("lang-select").value = lang;
    
    const ids = {
        't-subtitle': t.subtitle, 't-battery': t.battery, 't-reserve-runtime': t.runtimeTitle, 't-event': t.event,
        't-history': t.history, 't-last-on': t.lastOn, 't-last-off': t.lastOff,
        't-graph-title': t.gTitle, 't-lifepo-title': t.gLifepoTitle, 't-stats-title': t.gStatsTitle, 't-data-info': t.dataInfo,
        'm-home': t.mHome, 'm-monitoring': t.mMonitoring, 'm-charge': t.mCharge, 'm-graphs': t.mGraphs, 
        'm-settings': t.mSettings, 'm-about': t.mAbout,
        't-mon-voltage': t.monVoltage, 't-mon-power': t.monPower, 't-mon-energy': t.monEnergy, 't-mon-daily': t.monDaily,
        'btn-range-day': t.btnDay, 'btn-range-week': t.btnWeek, 'btn-range-month': t.btnMonth,
        't-set-interval-title': t.stTitle,
        't-set-desc': t.stDesc,
        't-btn-save': t.btnSave,
        't-set-info': t.stInfo,
        't-mon-logs-title': t.monLogsTitle,
        't-set-pzem-title': t.stPzemTitle,
        't-set-pzem-desc': t.stPzemDesc,
        't-btn-save-pzem': t.btnSavePzem,
        't-set-pzem-info': t.stPzemInfo,
        't-set-battery-title': t.stBatteryTitle,
        't-set-battery-desc': t.stBatteryDesc,
        't-btn-save-battery': t.btnSaveBattery,
        't-set-battery-info': t.stBatteryInfo,
        't-set-plug-title': t.stPlugTitle,
        't-set-plug-desc': t.stPlugDesc,
        't-btn-save-plug': t.btnSavePlug,
        't-set-plug-info': t.stPlugInfo,
        't-charge-voltage': t.chargeVoltage, 't-charge-current': t.chargeCurrent,
        't-charge-power': t.chargePower, 't-charge-energy': t.chargeEnergy,
        'charge-note': t.chargeNote, 't-charge-soc': t.socTitle
    };
    for (const [id, text] of Object.entries(ids)) {
        const el = document.getElementById(id);
        if(el) el.innerText = text;
    }
    renderAbout(lang);
}

function renderAbout(lang) {
    const t = translations[lang] || translations.uk;
    const title = document.getElementById("t-about-title");
    const updates = document.getElementById("t-about-updates");
    const body = document.getElementById("about-body");
    const log = document.getElementById("about-log");
    if (title) title.textContent = t.aboutTitle;
    if (updates) updates.textContent = t.aboutUpdates;
    if (body) {
        body.replaceChildren(...(t.aboutParagraphs || []).map((text) => {
            const p = document.createElement("p");
            p.textContent = text;
            return p;
        }));
    }
    if (!log) return;
    log.replaceChildren(...(t.aboutReleases || []).map((release) => {
        const card = document.createElement("article");
        card.className = "bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm border border-gray-200 dark:border-gray-700";
        const heading = document.createElement("div");
        heading.className = "text-xs font-bold tracking-wider text-blue-600 dark:text-blue-400";
        heading.textContent = `Ver ${release.version}`;
        const list = document.createElement("ul");
        list.className = "mt-2 list-disc space-y-1 pl-4 text-sm leading-relaxed text-gray-700 dark:text-gray-200";
        (release.notes || []).forEach((note) => {
            const item = document.createElement("li");
            item.textContent = note;
            list.appendChild(item);
        });
        card.append(heading, list);
        return card;
    }));
}

function updateThemeIcon() {
    const themeIcon = document.getElementById("theme-icon");
    if (document.documentElement.classList.contains("dark")) {
        themeIcon.classList.remove("fa-moon"); themeIcon.classList.add("fa-sun");
    } else {
        themeIcon.classList.remove("fa-sun"); themeIcon.classList.add("fa-moon");
    }
}

const CHARGE_ACTIVE_WATTS = 10;
const CHARGE_FRESH_MS = 8 * 60 * 1000;

export function renderCharge(reading, lang) {
    const t = translations[lang] || translations.uk;
    const card = document.getElementById('charge-status-card');
    const icon = document.getElementById('charge-status-icon');
    const title = document.getElementById('charge-status-text');
    const sub = document.getElementById('charge-status-sub');
    const updated = document.getElementById('charge-updated');
    if (!card || !title) return;

    const paint = (tone, heading, detail) => {
        const tones = {
            green: ['bg-green-100', 'border-green-200', 'dark:bg-green-900/30', 'dark:border-green-800', 'bg-green-500', 'text-green-700', 'dark:text-green-300'],
            amber: ['bg-amber-100', 'border-amber-200', 'dark:bg-amber-900/30', 'dark:border-amber-800', 'bg-amber-500', 'text-amber-700', 'dark:text-amber-300'],
            gray: ['bg-gray-100', 'border-gray-200', 'dark:bg-gray-800', 'dark:border-gray-700', 'bg-gray-500', 'text-gray-700', 'dark:text-gray-300']
        };
        card.className = `rounded-2xl p-6 text-center border ${tones[tone].slice(0, 4).join(' ')}`;
        icon.className = `relative inline-flex rounded-full h-16 w-16 ${tones[tone][4]} items-center justify-center text-white text-2xl shadow-lg mb-4`;
        title.className = `text-2xl font-bold ${tones[tone][5]} ${tones[tone][6]}`;
        title.textContent = heading;
        sub.textContent = detail;
    };

    const setValue = (id, value) => {
        const el = document.getElementById(id);
        if (el) el.textContent = value;
    };

    if (!reading) {
        paint('gray', t.chargeWait, t.chargeSubWait);
        setValue('charge-voltage', '--');
        setValue('charge-current', '--');
        setValue('charge-power', '--');
        setValue('charge-energy', '--');
        if (updated) updated.textContent = t.chargeWaiting;
        return;
    }

    const stamp = reading.timestamp && typeof reading.timestamp.toDate === 'function'
        ? reading.timestamp.toDate()
        : null;
    const fresh = stamp && (Date.now() - stamp.getTime()) < CHARGE_FRESH_MS;
    const power = Number(reading.power);
    const chargingNow = fresh && reading.on && power >= CHARGE_ACTIVE_WATTS;
    if (!fresh) paint('gray', t.chargeStale, t.chargeSubStale);
    else if (!reading.on) paint('gray', t.chargeOff, t.chargeSubOff);
    else if (chargingNow) paint('green', t.chargeOn, t.chargeSubOn);
    else paint('amber', t.chargeIdle, t.chargeSubIdle);

    const liveNumber = (value, digits) => Number.isFinite(Number(value)) ? Number(value).toFixed(digits) : '--';
    setValue('charge-voltage', fresh ? liveNumber(reading.voltage, 1) : '--');
    setValue('charge-current', chargingNow ? liveNumber(reading.current, 3) : '0.000');
    setValue('charge-power', chargingNow ? liveNumber(power, 1) : '0.0');
    setValue('charge-energy', liveNumber(reading.energy, 3));
    if (updated) {
        updated.textContent = stamp
            ? `${t.chargeUpdated}: ${stamp.toLocaleTimeString([], { hour12: false })}`
            : t.chargeWaiting;
    }
}

const CHARGE_AC_TO_BATTERY = 0.85;
const METER_GAP_MS = 180000;
const RESERVE_GAP_MS = 15 * 60 * 1000;
const PLUG_GAP_MS = 10 * 60 * 1000;
const FULL_HOLD_MS = 2 * 60 * 1000;

function replayLifepo(meters, charges, capacityWh, from, to) {
    const events = [];
    meters.forEach(sample => {
        if (sample.t < from || sample.t > to) return;
        events.push({ t: sample.t, kind: "meter", sample });
    });
    charges.forEach(sample => {
        if (sample.t < from || sample.t > to) return;
        events.push({ t: sample.t, kind: "charge", sample });
    });
    events.sort((a, b) => a.t - b.t || (a.kind === "charge" ? -1 : 1));

    let remaining = capacityWh;
    let intoWh = 0;
    let outWh = 0;
    let prevMeter = null;
    let prevCharge = null;
    let session = null;
    let lastSession = null;
    const openSession = (at) => {
        if (!session) session = { from: at, startWh: remaining, wh: 0 };
    };
    const closeSession = (at) => {
        if (!session) return;
        session.to = at;
        lastSession = session;
        session = null;
    };

    events.forEach(event => {
        if (event.kind === "meter") {
            const sample = event.sample;
            if (prevMeter) {
                const span = sample.t - prevMeter.t;
                const leftOn = prevMeter.mode === "reserve";
                const rightOn = sample.mode === "reserve";
                if (span > RESERVE_GAP_MS) {
                    closeSession(prevMeter.t);
                    if (rightOn) openSession(sample.t);
                } else if (span > 0 && (leftOn || rightOn)) {
                    if (leftOn || rightOn) openSession(leftOn ? prevMeter.t : sample.t);
                    const average = ((leftOn ? prevMeter.power : 0) + (rightOn ? sample.power : 0)) / 2;
                    const used = Math.min(remaining, average * (span / 3600000));
                    remaining -= used;
                    outWh += used;
                    if (session) session.wh += used;
                    if (!rightOn) closeSession(sample.t);
                } else if (!rightOn) {
                    closeSession(sample.t);
                }
            } else if (sample.mode === "reserve") {
                openSession(sample.t);
            }
            prevMeter = sample;
            return;
        }
        if (prevCharge) {
            const span = event.t - prevCharge.t;
            if (span > 0 && span <= PLUG_GAP_MS) {
                const average = ((prevCharge.charging ? prevCharge.power : 0) + (event.sample.charging ? event.sample.power : 0)) / 2;
                const added = Math.min(capacityWh - remaining, average * (span / 3600000) * CHARGE_AC_TO_BATTERY);
                remaining += added;
                intoWh += added;
            }
        }
        prevCharge = event.sample;
    });

    const shown = session || lastSession;
    return {
        remaining,
        intoWh,
        outWh,
        session: shown ? { ...shown, active: Boolean(session) } : null
    };
}

function sampleTimeMs(reading) {
    if (reading?.timestamp && typeof reading.timestamp.toDate === "function") {
        return reading.timestamp.toDate().getTime();
    }
    if (Number.isFinite(Number(reading?.timestamp_unix))) return Number(reading.timestamp_unix) * 1000;
    return null;
}

function wattsInside(samples, at, maxGap, wattsOf) {
    let previous = null;
    for (let index = 0; index < samples.length; index += 1) {
        const sample = samples[index];
        if (sample.t > at) {
            if (!previous) return 0;
            const span = sample.t - previous.t;
            if (span <= 0 || span > maxGap || at < previous.t) return 0;
            const left = wattsOf(previous);
            const right = wattsOf(sample);
            const fraction = (at - previous.t) / span;
            return left + (right - left) * fraction;
        }
        previous = sample;
    }
    if (!previous || at - previous.t > maxGap) return 0;
    return wattsOf(previous);
}

export function estimateLifepoReserve(meterReadings, chargeReadings, capacityKwh, nowMs = Date.now(), options = {}) {
    const capacity = Number(capacityKwh);
    const capacityWh = Number.isFinite(capacity) && capacity > 0 ? capacity * 1000 : 2400;
    const meters = filterMeterSeries(meterReadings || [])
        .map(reading => ({
            t: Number(reading.timestamp_unix) * 1000,
            power: Math.max(0, Number(reading.power) || 0),
            mode: classifySupply(reading)
        }))
        .filter(sample => Number.isFinite(sample.t))
        .sort((a, b) => a.t - b.t);
    const charges = (chargeReadings || [])
        .map(reading => {
            const power = Number(reading.power);
            const voltage = Number(reading.voltage);
            const charging = reading.on === true && Number.isFinite(power) && power >= CHARGE_ACTIVE_WATTS;
            return {
                t: sampleTimeMs(reading),
                power: charging ? power : 0,
                charging,
                live: Number.isFinite(voltage) && voltage >= SUPPLY_VOLTAGE_MIN
            };
        })
        .filter(sample => Number.isFinite(sample.t))
        .sort((a, b) => a.t - b.t);

    let fullAt = null;
    if (options.findAnchor !== false) for (let index = 1; index < charges.length; index += 1) {
        const previous = charges[index - 1];
        const current = charges[index];
        const span = current.t - previous.t;
        if (span <= 0 || span > PLUG_GAP_MS) continue;
        if (!previous.charging || current.charging || !current.live) continue;
        let heldUntil = current.t;
        let resumed = false;
        let broken = false;
        for (let follow = index + 1; follow < charges.length; follow += 1) {
            const gap = charges[follow].t - charges[follow - 1].t;
            if (gap <= 0 || gap > PLUG_GAP_MS || !charges[follow].live) {
                broken = true;
                break;
            }
            if (charges[follow].charging) {
                resumed = true;
                heldUntil = charges[follow].t;
                break;
            }
            heldUntil = charges[follow].t;
        }
        if (broken) continue;
        if (resumed && heldUntil - current.t < FULL_HOLD_MS) continue;
        fullAt = current.t;
    }

    const integrate = (samples, wattsOf, maxGap, from, to) => {
        let wh = 0;
        for (let index = 1; index < samples.length; index += 1) {
            const left = samples[index - 1];
            const right = samples[index];
            const span = right.t - left.t;
            if (span <= 0 || span > maxGap) continue;
            const start = from === null ? left.t : Math.max(left.t, from);
            const end = to === null ? right.t : Math.min(right.t, to);
            if (end <= start) continue;
            const average = (wattsOf(left) + wattsOf(right)) / 2;
            if (average <= 0) continue;
            wh += average * ((end - start) / span) * (span / 3600000);
        }
        return wh;
    };

    const reserveWatts = (sample) => sample.mode === "reserve" ? sample.power : 0;
    const chargeWatts = (sample) => sample.charging ? sample.power : 0;
    const reserve7AcWh = integrate(meters, reserveWatts, RESERVE_GAP_MS, null, null);
    const windowStart = charges.length ? charges[0].t : null;
    const lastChargeAt = charges.length ? charges[charges.length - 1].t : null;
    const lastMeterAt = meters.length ? meters[meters.length - 1].t : null;
    let windowEnd = windowStart;
    if (lastChargeAt !== null) {
        windowEnd = Math.max(windowEnd, nowMs - lastChargeAt <= PLUG_GAP_MS ? nowMs : lastChargeAt);
    }
    if (lastMeterAt !== null) {
        windowEnd = Math.max(windowEnd, nowMs - lastMeterAt <= METER_GAP_MS ? nowMs : lastMeterAt);
    }
    const chargeAcWh = windowStart === null ? 0 : integrate(charges, chargeWatts, PLUG_GAP_MS, windowStart, windowEnd);
    const reserveWindowAcWh = windowStart === null ? 0 : integrate(meters, reserveWatts, RESERVE_GAP_MS, windowStart, windowEnd);
    let intoBatteryWh = chargeAcWh * CHARGE_AC_TO_BATTERY;
    let outOfBatteryWh = reserveWindowAcWh;
    const weekBatteryWh = reserve7AcWh;
    const countedFrom = fullAt === null ? windowStart : fullAt;
    const replayed = fullAt !== null ? replayLifepo(meters, charges, capacityWh, fullAt, windowEnd) : null;
    const intoAfterWh = replayed ? replayed.intoWh : intoBatteryWh;
    const outAfterWh = replayed ? replayed.outWh : outOfBatteryWh;
    const session = replayed ? replayed.session : null;
    const remainingWh = replayed ? replayed.remaining : null;

    let lowWh = 0;
    let highWh = capacityWh;
    if (remainingWh !== null) {
        lowWh = remainingWh;
        highWh = remainingWh;
    } else if (windowStart !== null && windowEnd > windowStart) {
        const marks = new Set([windowStart, windowEnd]);
        charges.forEach(sample => {
            if (sample.t >= windowStart && sample.t <= windowEnd) marks.add(sample.t);
        });
        meters.forEach(sample => {
            if (sample.t >= windowStart && sample.t <= windowEnd) marks.add(sample.t);
        });
        const points = [...marks].sort((a, b) => a - b);
        for (let index = 1; index < points.length; index += 1) {
            const hours = (points[index] - points[index - 1]) / 3600000;
            const mid = (points[index] + points[index - 1]) / 2;
            const delta = (wattsInside(charges, mid, PLUG_GAP_MS, chargeWatts) * CHARGE_AC_TO_BATTERY
                - wattsInside(meters, mid, RESERVE_GAP_MS, reserveWatts)) * hours;
            lowWh = Math.min(capacityWh, Math.max(0, lowWh + delta));
            highWh = Math.min(capacityWh, Math.max(0, highWh + delta));
        }
    }

    return {
        ready: charges.length >= 2 && windowEnd > windowStart,
        capacityKwh: capacityWh / 1000,
        from: countedFrom,
        to: windowEnd,
        fullAt,
        chargeAcWh,
        intoBatteryWh: fullAt === null ? intoBatteryWh : intoAfterWh,
        outOfBatteryWh: fullAt === null ? outOfBatteryWh : outAfterWh,
        weekBatteryWh,
        netWh: (fullAt === null ? intoBatteryWh : intoAfterWh) - (fullAt === null ? outOfBatteryWh : outAfterWh),
        lowWh,
        highWh,
        session
    };
}

export function lifepoDailyCharge(readings, now = new Date()) {
    const samples = (readings || [])
        .map(reading => {
            const power = Number(reading.power);
            return {
                t: sampleTimeMs(reading),
                watts: reading.on === true && Number.isFinite(power) && power >= CHARGE_ACTIVE_WATTS ? power : 0
            };
        })
        .filter(sample => Number.isFinite(sample.t))
        .sort((a, b) => a.t - b.t);
    const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    start.setDate(start.getDate() - 6);
    const days = [];
    for (let offset = 0; offset < 7; offset += 1) {
        const day = new Date(start);
        day.setDate(start.getDate() + offset);
        days.push({
            label: `${String(day.getDate()).padStart(2, "0")}.${String(day.getMonth() + 1).padStart(2, "0")}`,
            start: day.getTime(),
            end: day.getTime() + 86400000,
            wh: 0
        });
    }
    const add = (from, to, watts) => {
        if (watts <= 0 || to <= from) return;
        const day = days.find(item => from >= item.start && from < item.end);
        if (!day) return;
        const end = Math.min(to, day.end);
        day.wh += watts * ((end - from) / 3600000);
        if (to > day.end) add(day.end, to, watts);
    };
    for (let index = 1; index < samples.length; index += 1) {
        const left = samples[index - 1];
        const right = samples[index];
        const span = right.t - left.t;
        if (span <= 0 || span > PLUG_GAP_MS) continue;
        add(left.t, right.t, (left.watts + right.watts) / 2);
    }
    return days.map(day => ({ label: day.label, kwh: day.wh / 1000 }));
}

export function reserveLevel(estimate) {
    if (!estimate?.ready || !(estimate.capacityKwh > 0)) return null;
    const capacityWh = estimate.capacityKwh * 1000;
    const lowPct = Math.round((estimate.lowWh / capacityWh) * 100);
    const highPct = Math.round((estimate.highWh / capacityWh) * 100);
    const anchored = Number.isFinite(estimate.fullAt);
    if (anchored) {
        const pct = Math.max(0, Math.min(100, lowPct));
        return { valueText: `${pct}%`, pct, remainingWh: estimate.lowWh, lowPct: pct, highPct: pct };
    }
    const known = highPct - lowPct <= 5;
    if (known) {
        const pct = Math.max(0, Math.min(100, Math.round((lowPct + highPct) / 2)));
        return {
            valueText: `${pct}%`,
            pct,
            remainingWh: (estimate.lowWh + estimate.highWh) / 2,
            lowPct,
            highPct
        };
    }
    const shift = `${estimate.netWh >= 0 ? "+" : "−"}${kwhText(Math.abs(estimate.netWh))}`;
    return {
        valueText: shift,
        pct: null,
        remainingWh: (estimate.lowWh + estimate.highWh) / 2,
        lowPct,
        highPct
    };
}

function kwhText(wh) {
    return (wh / 1000).toFixed(3);
}

function fill(template, values) {
    return Object.entries(values).reduce((text, [key, value]) => text.split(`{${key}}`).join(value), template);
}

export function renderChargeSoc(estimate, lang) {
    const valueEl = document.getElementById("charge-soc-value");
    const rangeEl = document.getElementById("charge-soc-range");
    const detailEl = document.getElementById("charge-soc-detail");
    const spanEl = document.getElementById("charge-soc-span");
    const trackEl = document.getElementById("charge-soc-track");
    if (!valueEl || !rangeEl || !detailEl || !spanEl || !trackEl) return;

    const t = translations[lang] || translations.uk;
    const emptyBar = () => {
        spanEl.style.left = "0%";
        spanEl.style.width = "0%";
        trackEl.classList.add("hidden");
    };
    if (!estimate) {
        valueEl.textContent = "--";
        rangeEl.textContent = "";
        detailEl.textContent = t.socWait;
        emptyBar();
        return;
    }

    const week = fill(t.socWeek, {
        week: kwhText(estimate.weekBatteryWh),
        cycles: estimate.capacityKwh > 0 ? (estimate.weekBatteryWh / 1000 / estimate.capacityKwh).toFixed(1) : "0.0"
    });
    if (!estimate.ready) {
        valueEl.textContent = "--";
        rangeEl.textContent = "";
        detailEl.textContent = `${t.socNoPlug} ${week} ${t.socFoot}`;
        emptyBar();
        return;
    }

    const lowPct = Math.round((estimate.lowWh / (estimate.capacityKwh * 1000)) * 100);
    const highPct = Math.round((estimate.highWh / (estimate.capacityKwh * 1000)) * 100);
    const level = reserveLevel(estimate);
    const fromDate = new Date(estimate.from);
    const when = `${String(fromDate.getDate()).padStart(2, "0")}.${String(fromDate.getMonth() + 1).padStart(2, "0")}, ${String(fromDate.getHours()).padStart(2, "0")}:${String(fromDate.getMinutes()).padStart(2, "0")}`;
    const anchored = Number.isFinite(estimate.fullAt);
    if (anchored) {
        const remainPct = Math.round((estimate.lowWh / (estimate.capacityKwh * 1000)) * 100);
        trackEl.classList.remove("hidden");
        spanEl.style.left = "0%";
        spanEl.style.width = `${Math.max(0, Math.min(100, level.pct))}%`;
        valueEl.textContent = level.valueText;
        rangeEl.textContent = `${kwhText(estimate.lowWh)} / ${estimate.capacityKwh.toFixed(1)}`;
        const sessionText = estimate.session?.active
            ? fill(t.socSession, {
                when: `${String(new Date(estimate.session.from).getDate()).padStart(2, "0")}.${String(new Date(estimate.session.from).getMonth() + 1).padStart(2, "0")}, ${String(new Date(estimate.session.from).getHours()).padStart(2, "0")}:${String(new Date(estimate.session.from).getMinutes()).padStart(2, "0")}`,
                start: kwhText(estimate.session.startWh),
                used: kwhText(estimate.session.wh)
            })
            : "";
        detailEl.textContent = `${fill(t.socFull, { when })} ${fill(t.socAfter, {
            batIn: kwhText(estimate.intoBatteryWh),
            batOut: kwhText(estimate.outOfBatteryWh),
            kwh: kwhText(estimate.lowWh),
            cap: estimate.capacityKwh.toFixed(1)
        })} ${sessionText} ${week} ${t.socFoot}`;
        return;
    }
    const known = highPct - lowPct <= 5;
    const shift = `${estimate.netWh >= 0 ? "+" : "−"}${kwhText(Math.abs(estimate.netWh))}`;
    const pct = estimate.capacityKwh > 0 ? ((estimate.netWh / 1000 / estimate.capacityKwh) * 100).toFixed(1) : "0.0";
    trackEl.classList.toggle("hidden", !known);
    spanEl.style.left = `${level.pct ?? Math.round((lowPct + highPct) / 2)}%`;
    spanEl.style.width = known ? "3%" : "0%";
    valueEl.textContent = level.valueText;
    rangeEl.textContent = fill(t.socRange, { low: lowPct, high: highPct });
    const body = fill(t.socBody, {
        from: when,
        acIn: kwhText(estimate.chargeAcWh),
        batIn: kwhText(estimate.intoBatteryWh),
        batOut: kwhText(estimate.outOfBatteryWh)
    });
    const verdict = known
        ? fill(t.socKnown, { kwh: kwhText((estimate.lowWh + estimate.highWh) / 2), cap: estimate.capacityKwh.toFixed(1) })
        : fill(t.socSpan, { low: lowPct, high: highPct, cap: estimate.capacityKwh.toFixed(1), shift, pct });
    detailEl.textContent = `${body} ${verdict} ${week} ${t.socFoot}`;
}

export const RESERVE_BATTERY_WH = 12 * 100;
export const SUPPLY_IDLE_WATTS = 25;
export const SUPPLY_VOLTAGE_MIN = 80;
export const METER_MAX_VOLTAGE = 300;
export const METER_MAX_CURRENT = 100;
export const METER_MAX_POWER = 25000;
export const METER_MAX_ENERGY = 1000000;
export const METER_MAX_ENERGY_STEP = 200;

export function isPlausibleMeterReading(reading) {
    const voltage = Number(reading?.voltage);
    const current = Number(reading?.current);
    const power = Number(reading?.power);
    const energy = Number(reading?.energy);
    if (!Number.isFinite(voltage) || voltage < 0 || voltage > METER_MAX_VOLTAGE) return false;
    if (!Number.isFinite(current) || current < 0 || current > METER_MAX_CURRENT) return false;
    if (!Number.isFinite(power) || power < 0 || power > METER_MAX_POWER) return false;
    if (!Number.isFinite(energy) || energy < 0 || energy > METER_MAX_ENERGY) return false;
    if (voltage >= SUPPLY_VOLTAGE_MIN && current >= 0.05 && power > voltage * current * 1.5 + 30) return false;
    return true;
}

export function filterMeterSeries(readings) {
    const kept = [];
    readings.forEach(reading => {
        if (!isPlausibleMeterReading(reading)) return;
        const energy = Number(reading.energy);
        const previous = kept.length ? Number(kept[kept.length - 1].energy) : null;
        if (previous !== null && energy - previous > METER_MAX_ENERGY_STEP) return;
        kept.push(reading);
    });
    return kept;
}

export function displayedPower(reading) {
    const voltage = Number(reading?.voltage);
    const power = Number(reading?.power);
    if (!Number.isFinite(voltage) || voltage < SUPPLY_VOLTAGE_MIN) return 0;
    return Number.isFinite(power) ? power : 0;
}

export function supplyEdgeTimes(readings, options = {}) {
    const historyExhausted = options.historyExhausted === true;
    const ordered = (readings || [])
        .filter(reading => Number.isFinite(Number(reading?.timestamp_unix)) && isPlausibleMeterReading(reading))
        .sort((a, b) => Number(b.timestamp_unix) - Number(a.timestamp_unix));
    if (!ordered.length) return { on: null, off: null, complete: historyExhausted };

    const isOn = (reading) => Number(reading.voltage) >= SUPPLY_VOLTAGE_MIN;
    const edgeDate = (reading) => new Date(Number(reading.timestamp_unix) * 1000);
    let index = 0;
    const currentOn = isOn(ordered[0]);
    while (index < ordered.length && isOn(ordered[index]) === currentOn) index += 1;
    const sawOpposite = index < ordered.length;
    const currentEdge = ordered[index - 1];
    let previousEdge = null;
    let previousBounded = false;
    if (sawOpposite) {
        const previousOn = !currentOn;
        let previous = index;
        while (previous < ordered.length && isOn(ordered[previous]) === previousOn) previous += 1;
        previousBounded = previous < ordered.length || historyExhausted;
        if (previousBounded) previousEdge = ordered[previous - 1];
    }

    const currentBounded = sawOpposite || historyExhausted;
    const onReading = currentOn ? (currentBounded ? currentEdge : null) : (previousBounded ? previousEdge : null);
    const offReading = currentOn ? (previousBounded ? previousEdge : null) : (currentBounded ? currentEdge : null);
    return {
        on: onReading ? edgeDate(onReading) : null,
        off: offReading ? edgeDate(offReading) : null,
        complete: currentBounded && (!sawOpposite || previousBounded)
    };
}

function mainsEventTime(event) {
    if (!event?.timestamp) return null;
    const time = event.timestamp.toDate ? event.timestamp.toDate() : new Date(event.timestamp);
    return time instanceof Date && !Number.isNaN(time.getTime()) ? time : null;
}

export function silenceOutageEdges(readings, events) {
    const ordered = (readings || [])
        .filter(reading => Number.isFinite(Number(reading?.timestamp_unix)) && isPlausibleMeterReading(reading))
        .sort((a, b) => Number(a.timestamp_unix) - Number(b.timestamp_unix));
    const mains = (events || []).map(event => {
        if (!event || !["RoutineCheck", "PowerLost", "PowerRestored", "SystemStart"].includes(event.device)) return null;
        const time = mainsEventTime(event);
        if (!time) return null;
        return { time, value: Number(event.value) };
    }).filter(Boolean);

    let found = null;
    for (let index = 1; index < ordered.length; index += 1) {
        const previousAt = Number(ordered[index - 1].timestamp_unix) * 1000;
        const nextAt = Number(ordered[index].timestamp_unix) * 1000;
        if (nextAt - previousAt < 180000) continue;
        if (Number(ordered[index - 1].voltage) < SUPPLY_VOLTAGE_MIN || Number(ordered[index].voltage) < SUPPLY_VOLTAGE_MIN) continue;
        const offs = mains
            .filter(event => event.value === 0 && event.time.getTime() > previousAt && event.time.getTime() < nextAt)
            .sort((a, b) => a.time - b.time);
        if (!offs.length) continue;
        found = { off: offs[0].time, on: new Date(nextAt) };
    }
    return found;
}

function formatEdgeTime(date) {
    if (!(date instanceof Date) || Number.isNaN(date.getTime())) return "--:--";
    const time = date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false });
    const now = new Date();
    const sameDay = date.getFullYear() === now.getFullYear() && date.getMonth() === now.getMonth() && date.getDate() === now.getDate();
    if (sameDay) return time;
    return `${String(date.getDate()).padStart(2, "0")}.${String(date.getMonth() + 1).padStart(2, "0")} ${time}`;
}

export function renderSupplyEdgeResult(edges) {
    const onEl = document.getElementById("time-last-on");
    const offEl = document.getElementById("time-last-off");
    if (onEl) onEl.innerText = formatEdgeTime(edges?.on);
    if (offEl) offEl.innerText = formatEdgeTime(edges?.off);
}

export function renderSupplyEdges(readings) {
    renderSupplyEdgeResult(supplyEdgeTimes(readings));
}

function mainsEvents(events) {
    return (events || []).map(event => {
        if (!event || !["RoutineCheck", "PowerLost", "PowerRestored", "SystemStart"].includes(event.device)) return null;
        const time = event.timestamp?.toDate ? event.timestamp.toDate() : new Date(event.timestamp);
        if (!(time instanceof Date) || Number.isNaN(time.getTime())) return null;
        return { time, value: Number(event.value) };
    }).filter(Boolean).sort((a, b) => b.time - a.time);
}

export function newestInverterOff(events) {
    const parsed = mainsEvents(events);
    if (!parsed.length || parsed[0].value !== 0) return null;
    let edge = null;
    for (const event of parsed) {
        if (event.value !== 0) return edge ? edge.time : null;
        edge = event;
    }
    return null;
}

export function supplyReadingForDisplay(reading, events) {
    const newest = mainsEvents(events)[0];
    if (!reading || !newest || newest.value !== 0) return reading;
    const meterAt = Number(reading.timestamp_unix) * 1000;
    if (Number.isFinite(meterAt) && newest.time.getTime() <= meterAt) return reading;
    return { ...reading, voltage: 0, power: 0, current: 0 };
}

export function classifySupply(reading) {
    const voltage = Number(reading?.voltage);
    const power = Number(reading?.power);
    if (!Number.isFinite(voltage) || voltage < SUPPLY_VOLTAGE_MIN) return "blackout";
    if (Number.isFinite(power) && power > SUPPLY_IDLE_WATTS) return "reserve";
    return "grid";
}

function panelLineLive(chargeReading) {
    const stamp = chargeReading?.timestamp && typeof chargeReading.timestamp.toDate === "function"
        ? chargeReading.timestamp.toDate()
        : null;
    if (!stamp || (Date.now() - stamp.getTime()) >= CHARGE_FRESH_MS) return false;
    const voltage = Number(chargeReading.voltage);
    return chargeReading.on === true && Number.isFinite(voltage) && voltage >= SUPPLY_VOLTAGE_MIN;
}

export function renderSupplyStatus(reading, currentLang, chargeReading = null) {
    const t = translations[currentLang];
    const mode = classifySupply(reading);
    const voltage = Number(reading?.voltage);
    const power = displayedPower(reading);
    const voltageText = Number.isFinite(voltage) ? voltage.toFixed(0) : "--";
    const powerText = power.toFixed(0);
    const statusCard = document.getElementById("status-card");
    const statusText = document.getElementById("status-text");
    const statusSubtext = document.getElementById("status-subtext");
    const statusGridNote = document.getElementById("status-grid-note");
    const statusIconBg = document.getElementById("status-icon-bg");
    const statusPing = document.getElementById("status-ping");
    const modes = {
        grid: ["bg-green-100 dark:bg-green-900/30 border border-green-200 dark:border-green-800", "text-green-700 dark:text-green-400", "bg-green-500 shadow-green-500/50", "fa-bolt", t.powerOn, t.subOn, false],
        reserve: ["bg-amber-100 dark:bg-amber-900/30 border border-amber-200 dark:border-amber-800", "text-amber-700 dark:text-amber-400", "bg-amber-500 shadow-amber-500/50", "fa-car-battery", t.powerReserve, t.subReserve, true],
        blackout: ["bg-red-100 dark:bg-red-900/30 border border-red-200 dark:border-red-800", "text-red-700 dark:text-red-400", "bg-red-500 shadow-red-500/50", "fa-plug-circle-xmark", t.powerOff, t.subOff, true]
    };
    const [cardClass, textClass, iconClass, icon, title, subtitle, hidePing] = modes[mode];
    const cityWhileReserve = mode === "reserve" && panelLineLive(chargeReading);
    statusCard.className = `${cardClass} rounded-2xl p-6 text-center transition-colors duration-500 flex flex-col`;
    statusText.className = `text-2xl font-bold ${textClass}`;
    statusText.innerText = title;
    statusSubtext.innerText = cityWhileReserve
        ? `${t.voltLabel}: ${voltageText} V\n${t.powerLabel}: ${powerText} W`
        : `${subtitle}\n${t.voltLabel}: ${voltageText} V\n${t.powerLabel}: ${powerText} W`;
    if (statusGridNote) {
        if (cityWhileReserve) {
            statusGridNote.className = "inline-flex self-center items-center gap-2 text-sm font-bold mt-3 px-3 py-1.5 rounded-full bg-green-600 text-white shadow-md";
            statusGridNote.innerHTML = `<i class="fas fa-bolt"></i><span></span>`;
            statusGridNote.querySelector("span").textContent = t.subReserveGrid;
        } else {
            statusGridNote.textContent = "";
            statusGridNote.className = "hidden";
        }
    }
    statusIconBg.className = `relative inline-flex rounded-full h-16 w-16 ${iconClass} items-center justify-center text-white text-2xl shadow-lg`;
    statusIconBg.innerHTML = `<i class="fas ${icon}"></i>`;
    statusPing.classList.toggle("hidden", hidePing);
}

function formatRuntime(hours) {
    const safe = Math.max(0, hours);
    let h = Math.floor(safe);
    let m = Math.round((safe - h) * 60);
    if (m === 60) {
        h += 1;
        m = 0;
    }
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

export function renderReserveRuntime(reading, estimate, currentLang, chargeReading = null) {
    const card = document.getElementById("reserve-runtime");
    const valueEl = document.getElementById("reserve-runtime-value");
    const noteEl = document.getElementById("reserve-runtime-note");
    const statusEl = document.getElementById("reserve-runtime-status");
    const leftEl = document.getElementById("reserve-runtime-left");
    const barEl = document.getElementById("reserve-runtime-bar");
    if (!card || !valueEl || !noteEl || !statusEl || !barEl) return;

    const t = translations[currentLang] || translations.uk;
    const stamp = chargeReading?.timestamp && typeof chargeReading.timestamp.toDate === "function"
        ? chargeReading.timestamp.toDate()
        : null;
    const chargeFresh = stamp && (Date.now() - stamp.getTime()) < CHARGE_FRESH_MS;
    const chargePower = Number(chargeReading?.power);
    const charging = chargeFresh && chargeReading.on && chargePower >= CHARGE_ACTIVE_WATTS;
    const onReserve = reading && classifySupply(reading) === "reserve";
    const level = reserveLevel(estimate);

    const paint = (tone, status, value, note, barPercent, barClass) => {
        const tones = {
            green: "bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800",
            amber: "bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800",
            gray: "bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700"
        };
        const statusTones = {
            green: "text-green-600 dark:text-green-300",
            amber: "text-amber-700 dark:text-amber-300",
            gray: "text-gray-400"
        };
        card.className = `rounded-2xl p-5 shadow-sm ${tones[tone]}`;
        statusEl.className = `text-xs font-bold uppercase tracking-wider ${statusTones[tone]}`;
        statusEl.textContent = status;
        valueEl.textContent = value;
        noteEl.textContent = note;
        barEl.style.width = `${Math.max(0, Math.min(100, barPercent))}%`;
        barEl.className = `${barClass} h-2.5 rounded-full transition-all duration-700`;
        if (leftEl) {
            const power = Number(reading?.power);
            if (onReserve && level?.remainingWh != null && Number.isFinite(power) && power > 0) {
                leftEl.textContent = t.runtimeLeft.replace("{time}", formatRuntime(level.remainingWh / power));
                leftEl.classList.remove("hidden");
    } else {
                leftEl.textContent = "";
                leftEl.classList.add("hidden");
            }
        }
    };

    const session = estimate?.session?.active ? estimate.session : null;
    const sessionWhen = session
        ? `${String(new Date(session.from).getHours()).padStart(2, "0")}:${String(new Date(session.from).getMinutes()).padStart(2, "0")}`
        : "";
    const levelNote = level
        ? `${t.runtimeLevelNote
            .replace("{kwh}", kwhText(level.remainingWh))
            .replace("{capacity}", estimate.capacityKwh.toFixed(3))}${session ? ` ${fill(t.socSession, {
            when: sessionWhen,
            start: kwhText(session.startWh),
            used: kwhText(session.wh)
        })}` : ""}`
        : t.runtimeWait;
    const shownValue = level ? level.valueText : "--";
    const shownBar = level?.pct ?? 0;

    if (!chargeFresh && !onReserve) {
        paint("gray", t.runtimeNoLink, shownValue, level ? levelNote : t.runtimeNoLinkNote, shownBar, "bg-gray-400");
        return;
    }

    if (onReserve) {
        paint("amber", t.runtimeDischarge, shownValue, levelNote, shownBar, "bg-amber-500");
        return;
    }

    if (charging) {
        paint(
            "green",
            t.runtimeCharge,
            shownValue,
            level ? levelNote : t.runtimeChargeNote
                .replace("{power}", chargePower.toFixed(0))
                .replace("{volt}", Number(chargeReading.voltage).toFixed(1))
                .replace("{amp}", Number(chargeReading.current).toFixed(2)),
            shownBar,
            "bg-green-500"
        );
        return;
    }

    paint("gray", t.runtimeIdle, shownValue, levelNote, shownBar, "bg-gray-400");
}

const BOARD_LINK_MS = 3 * 60 * 1000;

function sampleAgeMs(sample) {
    const unix = Number(sample?.timestamp_unix);
    if (Number.isFinite(unix) && unix > 0) return Date.now() - unix * 1000;
    const stamp = sample?.timestamp?.toDate ? sample.timestamp.toDate() : null;
    if (stamp instanceof Date && !Number.isNaN(stamp.getTime())) return Date.now() - stamp.getTime();
    return null;
}

export function renderBoardLink(meterReading, eventReading, currentLang) {
    const icon = document.getElementById("link-indicator");
    const glyph = document.getElementById("link-indicator-icon");
    if (!icon || !glyph) return;

    const t = translations[currentLang] || translations.uk;
    const ages = [sampleAgeMs(meterReading), sampleAgeMs(eventReading)].filter(age => age != null);
    const age = ages.length ? Math.min(...ages) : null;
    const browserOffline = typeof navigator !== "undefined" && navigator.onLine === false;

    let name = "fa-wifi";
    let color = "text-gray-400";
    let title = t.linkWait;
    if (browserOffline) {
        name = "fa-wifi-slash";
        color = "text-red-500";
        title = t.linkOffline;
    } else if (age == null) {
        title = t.linkWait;
    } else if (age > BOARD_LINK_MS) {
        name = "fa-wifi-slash";
        color = "text-amber-500";
        const seen = new Date(Date.now() - age);
        title = `${t.linkStale}: ${seen.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false })}`;
    } else {
        color = "text-green-500";
        title = t.linkOnline;
    }

    icon.title = title;
    icon.setAttribute("aria-label", title);
    icon.className = `inline-flex h-8 w-8 items-center justify-center text-lg ${color}`;
    glyph.className = `fas ${name}`;
}

// Экранирует значение из базы перед вставкой в HTML-шаблон.
// Всё, что приходит из Firestore, может быть записано не только платой.
function esc(value) {
    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

export function renderHome(docs, currentLang) {
    const t = translations[currentLang];
    const latest = docs[0]; 
    const batLevel = latest.battery || 0;
    const eventType = latest.device || "Event";

    // Battery
    const batteryBar = document.getElementById("battery-bar");
    document.getElementById("battery-percent").innerText = batLevel + "%"; 
    batteryBar.style.width = batLevel + "%";
    if (batLevel > 50) batteryBar.className = "bg-blue-500 h-4 rounded-full transition-all duration-1000 ease-out";
    else if (batLevel > 20) batteryBar.className = "bg-yellow-500 h-4 rounded-full transition-all duration-1000 ease-out";
    else batteryBar.className = "bg-red-500 h-4 rounded-full transition-all duration-1000 ease-out";

    // Update Times (ИСПРАВЛЕНО НА 24 ЧАСА)
    let timeString = "--:--";
    if (latest.timestamp && latest.timestamp.toDate) timeString = latest.timestamp.toDate().toLocaleTimeString([], { hour12: false });
    document.getElementById("last-update").innerText = `${t.updated}: ${timeString}`;
    document.getElementById("last-event-type").innerText = eventType;

    // History List
    let listHTML = "";
    docs.slice(0, 10).forEach((data) => {
        const evt = data.device || "Event";
        
        let timeStr = "--:--:--"; 
        let dateStr = "";
        if (data.timestamp && data.timestamp.toDate) {
            const dateObj = data.timestamp.toDate();
            timeStr = dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
            dateStr = String(dateObj.getDate()).padStart(2, '0') + '.' + String(dateObj.getMonth() + 1).padStart(2, '0');
        }
        
        let borderClass = 'border-gray-300';
        if (evt === "PowerRestored") borderClass = 'border-green-500'; 
        else if (evt === "PowerLost") borderClass = 'border-red-500'; 
        else if (evt === "RoutineCheck") borderClass = 'border-blue-300';
        
        const volStr = data.voltage !== undefined ? ` | <span class="text-gray-600 dark:text-gray-300 font-bold">${esc(data.voltage)}V</span>` : '';

        listHTML += `
        <li class="flex items-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg text-sm border-l-4 ${borderClass} transition hover:bg-gray-100 dark:hover:bg-gray-700">
            <div class="flex-grow">
                <div class="font-medium text-gray-700 dark:text-gray-200">${esc(evt)}</div>
                <div class="text-xs text-gray-400">
                    Bat: ${esc(data.battery)}%${volStr} | Val: ${esc(data.value)}
                </div>
            </div>
            <div class="flex flex-col items-end flex-shrink-0">
                <span class="text-[10px] font-bold text-gray-400 dark:text-gray-500 mb-1 tracking-wider">${esc(dateStr)}</span>
                <span class="text-gray-500 dark:text-gray-400 text-xs font-mono bg-gray-200 dark:bg-gray-900 px-2 py-1 rounded whitespace-nowrap">
                ${esc(timeStr)}
            </span>
            </div>
        </li>`;
    });
    document.getElementById("logs-list").innerHTML = listHTML;
}

export function updateMonitoringCards(latest, todayStartEnergy) {
    document.getElementById('mon-voltage').innerText = latest.voltage;
    document.getElementById('mon-power').innerText = displayedPower(latest);
    document.getElementById('mon-energy').innerText = latest.energy;

    if(todayStartEnergy !== null) {
        let daily = (latest.energy - todayStartEnergy).toFixed(3);
        if(daily < 0) daily = 0;
        document.getElementById('mon-daily').innerText = daily;
    }
}

// === НОВИЙ ДИЗАЙН ЛОГІВ (З додаванням дати) ===
export function renderSystemLogs(docs) {
    const listContainer = document.getElementById('system-logs-list');
    if (!listContainer) return;

    if (!docs || docs.length === 0) {
        listContainer.innerHTML = `<li class="p-4 text-center text-sm text-gray-400">Немає записів</li>`;
        return;
    }

    const t = translations[localStorage.getItem('lang') || 'uk']; 
    let html = '';
    
    docs.forEach(doc => {
        // 1. Форматуємо ЧАС та ДАТУ окремо
        let timeStr = "--:--:--";
        let dateStr = "";
        
        if (doc.timestamp && doc.timestamp.toDate) {
            const dateObj = doc.timestamp.toDate();
            // ИСПРАВЛЕНО НА 24 ЧАСА
            timeStr = dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
            dateStr = String(dateObj.getDate()).padStart(2, '0') + '.' + String(dateObj.getMonth() + 1).padStart(2, '0');
        } else if (doc.created_at) {
            if (doc.created_at.includes(' ')) {
                const parts = doc.created_at.split(' ');
                timeStr = parts[1]; // "14:30:00"
                
                const dateParts = parts[0].split('-'); 
                if (dateParts.length === 3) {
                    dateStr = `${dateParts[2]}.${dateParts[1]}`; 
                } else {
                    dateStr = parts[0];
                }
            } else {
                timeStr = doc.created_at;
            }
        }

        const level = (doc.level || doc.type || "INFO").toUpperCase();
        let borderClass = "border-blue-400"; 
        let textLevelClass = "text-blue-600 dark:text-blue-400";

        if (level === "ERROR") {
            borderClass = "border-red-500";
            textLevelClass = "text-red-600 dark:text-red-400";
        } else if (level === "WARN" || level === "WARNING") {
            borderClass = "border-yellow-500";
            textLevelClass = "text-yellow-600 dark:text-yellow-400";
        }

        const msg = doc.message || doc.event || doc.text || JSON.stringify(doc);
        const reason = doc.reason ? doc.reason.trim() : "";
        const subText = reason ? `<span class="font-semibold text-gray-500 dark:text-gray-400">${t.lblReason}</span> ${esc(reason)}` : "Системне повідомлення";

        html += `
        <li class="flex items-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg text-sm border-l-4 ${borderClass} transition hover:bg-gray-100 dark:hover:bg-gray-700">
            <div class="flex-grow pr-2">
                <div class="font-bold ${textLevelClass}">
                    ${esc(level)} <span class="font-medium text-gray-700 dark:text-gray-200">| ${esc(msg)}</span>
                </div>
                <div class="text-xs text-gray-400 mt-0.5">
                    ${subText}
                </div>
            </div>

            <div class="flex flex-col items-end flex-shrink-0">
                <span class="text-[10px] font-bold text-gray-400 dark:text-gray-500 mb-1 tracking-wider">${esc(dateStr)}</span>
                <span class="text-gray-500 dark:text-gray-400 text-xs font-mono bg-gray-200 dark:bg-gray-900 px-2 py-1 rounded whitespace-nowrap">
                    ${esc(timeStr)}
                </span>
            </div>
        </li>`;
    });
    
    listContainer.innerHTML = html;
}