"use client";

import { useMemo, useState } from "react";

import { Dialog } from "@headlessui/react";

type CalendarDay = {
    day: number;
    fromOtherMonth: boolean;
    date: Date;
    background?: string;
};

const months = [
    "Janeiro",
    "Fevereiro",
    "Março",
    "Abril",
    "Maio",
    "Junho",
    "Julho",
    "Agosto",
    "Setembro",
    "Outubro",
    "Novembro",
    "Dezembro",
];

const weekdays = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sab"];

const getDaysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();

const generateCalendarDays = (year: number, month: number): CalendarDay[] => {
    const firstDayOfMonth = new Date(year, month, 1);
    const daysInMonth = getDaysInMonth(year, month);
    const weekdayOfFirstDay = firstDayOfMonth.getDay();
    const daysInLastMonth = month === 0 ? getDaysInMonth(year - 1, 11) : getDaysInMonth(year, month - 1);

    const previousMonthDays: CalendarDay[] = Array.from({ length: weekdayOfFirstDay }, (_, index) => ({
        day: daysInLastMonth - index,
        fromOtherMonth: true,
        date: new Date(year, month - 1, daysInLastMonth - index),
    })).reverse();

    const currentMonthDays: CalendarDay[] = Array.from({ length: daysInMonth }, (_, index) => ({
        day: index + 1,
        fromOtherMonth: false,
        date: new Date(year, month, index + 1),
        background:
            new Date(year, month, index + 2) >= new Date()
                ? "day-frame-hover bg-white"
                : "day-frame-hover day-past-this-month day-from-another-month bg-white",
    }));

    const totalDays = weekdayOfFirstDay + daysInMonth;
    const nextMonthDaysCount = 7 - (totalDays % 7);
    const nextMonthDays: CalendarDay[] = Array.from(
        { length: nextMonthDaysCount === 7 ? 0 : nextMonthDaysCount },
        (_, index) => ({
            day: index + 1,
            fromOtherMonth: true,
            date: new Date(year, month + 1, index + 1),
        }),
    );

    return [...previousMonthDays, ...currentMonthDays, ...nextMonthDays];
};

function CalendarDialog({
    open,
    title,
    children,
    onClose,
}: {
    open: boolean;
    title: string;
    children: React.ReactNode;
    onClose: () => void;
}) {
    return (
        <Dialog open={open} onClose={onClose} className="relative z-50">
            <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
            <div className="fixed inset-0 flex items-center justify-center p-4">
                <Dialog.Panel className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
                    <Dialog.Title className="text-xl font-semibold text-gray-900">{title}</Dialog.Title>
                    <div className="mt-4 text-sm text-gray-700">{children}</div>
                    <div className="mt-6 flex justify-end">
                        <button
                            type="button"
                            onClick={onClose}
                            className="rounded-lg bg-teal-500 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-600"
                        >
                            Fechar
                        </button>
                    </div>
                </Dialog.Panel>
            </div>
        </Dialog>
    );
}

export default function CalendarioPage() {
    const [currentDate, setCurrentDate] = useState(() => new Date());
    const [dayModalOpen, setDayModalOpen] = useState(false);
    const [intervalModalOpen, setIntervalModalOpen] = useState(false);
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);
    const [intervalDate, setIntervalDate] = useState("");

    const renderDays = useMemo(() => {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();

        return generateCalendarDays(year, month);
    }, [currentDate]);

    const handleMonthChange = (direction: number) => {
        setCurrentDate((previousDate) => new Date(previousDate.getFullYear(), previousDate.getMonth() + direction, 1));
    };

    const openDayPage = (date: Date) => {
        setSelectedDate(date);
        setDayModalOpen(true);
    };

    const handleIntervalSubmit = () => {
        if (!intervalDate) {
            return;
        }

        const date = new Date(intervalDate);
        date.setDate(date.getDate() + 1);
        openDayPage(date);
        setIntervalModalOpen(false);
    };

    return (
        <div className="w-full rounded-3xl bg-white p-4 shadow-sm ring-1 ring-gray-200 sm:p-6 lg:p-8">
            <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-600">Calendário</p>
                    <h1 className="mt-1 text-3xl font-bold text-gray-900">
                        {months[currentDate.getMonth()]} de {currentDate.getFullYear()}
                    </h1>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                    <button
                        type="button"
                        onClick={() => handleMonthChange(-1)}
                        className="inline-flex h-11 items-center justify-center rounded-xl border border-gray-300 px-4 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                        aria-label="Mês anterior"
                    >
                        Anterior
                    </button>
                    <button
                        type="button"
                        onClick={() => handleMonthChange(1)}
                        className="inline-flex h-11 items-center justify-center rounded-xl border border-gray-300 px-4 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                        aria-label="Próximo mês"
                    >
                        Próximo
                    </button>
                    <button
                        type="button"
                        onClick={() => setIntervalModalOpen(true)}
                        className="inline-flex h-11 items-center justify-center rounded-xl bg-teal-500 px-4 text-sm font-semibold text-white transition hover:bg-teal-600"
                    >
                        Verificar intervalo
                    </button>
                </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white">
                <div className="grid grid-cols-7 bg-gray-100">
                    {weekdays.map((weekday) => (
                        <div key={weekday} className="border-b border-l border-gray-200 px-3 py-3 text-center text-sm font-semibold uppercase tracking-wide text-gray-600 first:border-l-0">
                            {weekday}
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-7 bg-white">
                    {renderDays.map((item) => (
                        <button
                            key={item.date.toISOString()}
                            type="button"
                            onClick={() => openDayPage(item.date)}
                            className={`min-h-28 border-b border-l border-gray-200 p-3 text-left transition first:border-l-0 hover:bg-teal-50 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-teal-500 ${
                                item.fromOtherMonth
                                    ? "bg-gray-50 text-gray-400"
                                    : item.background ?? "bg-white text-gray-900"
                            }`}
                        >
                            <div className="flex h-full flex-col justify-between">
                                <span className={`inline-flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold ${item.fromOtherMonth ? "bg-gray-200 text-gray-500" : "bg-teal-500 text-white"}`}>
                                    {item.day}
                                </span>
                                {!item.fromOtherMonth && (
                                    <span className="text-xs font-medium text-gray-400">Abrir dia</span>
                                )}
                            </div>
                        </button>
                    ))}
                </div>
            </div>

            <CalendarDialog
                open={dayModalOpen}
                title="Detalhes do dia"
                onClose={() => setDayModalOpen(false)}
            >
                <p>
                    Data selecionada: <strong>{selectedDate?.toLocaleDateString("pt-BR") ?? "-"}</strong>
                </p>
            </CalendarDialog>

            <CalendarDialog
                open={intervalModalOpen}
                title="Verificar disponibilidade em intervalo"
                onClose={() => setIntervalModalOpen(false)}
            >
                <div className="space-y-4">
                    <label className="block text-sm font-medium text-gray-700">
                        Data de referência
                        <input
                            type="date"
                            value={intervalDate}
                            onChange={(event) => setIntervalDate(event.target.value)}
                            className="mt-2 w-full rounded-lg border border-gray-300 px-3 py-2"
                        />
                    </label>
                    <button
                        type="button"
                        onClick={handleIntervalSubmit}
                        className="rounded-lg bg-teal-500 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-600"
                    >
                        Verificar
                    </button>
                </div>
            </CalendarDialog>
        </div>
    );
}