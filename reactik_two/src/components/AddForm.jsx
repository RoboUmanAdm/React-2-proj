import { useState, useEffect, useRef, useContext } from 'react';
import { FaWindowClose } from "react-icons/fa";
import { ContextStore } from '../store/ContextStore';

function AddForm({ open }) {
    const [title, setTitle] = useState('');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [color, setColor] = useState('#000000');
    const titleRef = useRef(null);
    const dateRef = useRef(null);
    const timeRef = useRef(null);

    let {addEvent} = useContext(ContextStore);

    const hadleSubmit = (e) => {
        e.preventDefault();
        if(correct) {
            addEvent({title, date, time, color});
            props.open(false);
        }
    }

    useEffect(() => {
        titleRef.current.style.display = "none";
        dateRef.current.style.display = "none";
        timeRef.current.style.display = "none";
        if(title.length < 1) {
            titleRef.current.style.display = "block";
        }
        if(date.length < 1) {
            dateRef.current.style.display = "block";
        }
        if(time.length < 1) {
            timeRef.current.style.display = "block";
        }
    }, [title, date, time]);

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-sm"
            onClick={(e) => e.target === e.currentTarget && open(false)}
        >
            <section
                aria-labelledby="add-event-title"
                aria-modal="true"
                className="relative my-auto w-full max-w-xl rounded-3xl border border-white/50 bg-white p-6 shadow-2xl shadow-slate-950/30 sm:p-8"
                role="dialog"
            >
                <div className="mb-8 flex items-start justify-between gap-4">
                    <div>
                        <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-indigo-600">Calendar</p>
                        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl" id="add-event-title">
                            Add new event
                        </h1>
                    </div>
                    <button
                        aria-label="Close form"
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-indigo-100"
                        onClick={() => open(false)}
                        type="button"
                    >
                        <FaWindowClose aria-hidden="true" size={18} />
                    </button>
                </div>

                <div className="space-y-5">
                    <div className="space-y-2">
                        <label className="block text-sm font-semibold text-slate-700" htmlFor="title">Event name</label>
                        <input
                            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                            id="title"
                            name="title"
                            onChange={(e) => setTitle(e.target.value)}
                            type="text"
                            value={title}
                        />
                        <span className="block text-sm font-medium text-rose-600" ref={titleRef}>Title is empty</span>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                        <div className="space-y-2">
                            <label className="block text-sm font-semibold text-slate-700" htmlFor="date">Event date</label>
                            <input
                                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                                id="date"
                                name="date"
                                onChange={(e) => setDate(e.target.value)}
                                type="date"
                                value={date}
                            />
                            <span className="block text-sm font-medium text-rose-600" ref={dateRef}>Date is empty</span>
                        </div>

                        <div className="space-y-2">
                            <label className="block text-sm font-semibold text-slate-700" htmlFor="time">Event time</label>
                            <input
                                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                                id="time"
                                name="time"
                                onChange={(e) => setTime(e.target.value)}
                                type="time"
                                value={time}
                            />
                            <span className="block text-sm font-medium text-rose-600" ref={timeRef}>Time is empty</span>
                        </div>
                    </div>

                    <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
                        <label className="text-sm font-semibold text-slate-700" htmlFor="color">Event color</label>
                        <input
                            className="h-10 w-14 cursor-pointer rounded-lg border-0 bg-transparent p-1"
                            id="color"
                            name="color"
                            onChange={(e) => setColor(e.target.value)}
                            type="color"
                            value={color}
                        />
                    </div>

                    <button
                        className="w-full rounded-xl bg-indigo-600 px-5 py-3.5 font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-indigo-200 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:shadow-none"
                        disabled={!title || !date || !time}
                        type="button"
                        onClick={handleSubmit}
                    >
                        Add event
                    </button>
                </div>
            </section>
        </div>
    );
}

export default AddForm;