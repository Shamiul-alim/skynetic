"use client";

import { useEffect, useState } from "react";

type LocalTimeProps = {
    timeZone?: string;
};

function formatTime(date: Date, timeZone: string) {
    return new Intl.DateTimeFormat("en-US", {
        timeZone,
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
    }).format(date);
}

export default function LocalTime({ timeZone = "Asia/Dhaka" }: LocalTimeProps) {
    const [time, setTime] = useState("");

    useEffect(() => {
        const updateTime = () => {
            setTime(formatTime(new Date(), timeZone));
        };

        updateTime();

        const timer = window.setInterval(updateTime, 1000);

        return () => {
            window.clearInterval(timer);
        };
    }, [timeZone]);

    return (
        <p className="text-white/95">
            Local Time {time || "--:--"}
        </p>
    );
}