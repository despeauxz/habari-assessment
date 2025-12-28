"use client"

import { clsx } from "clsx";
import moment from "moment";
import { twMerge } from "tailwind-merge";
import {
    BarChart,
    Briefcase,
    Clipboard,
    Users,
    Smartphone,
    Rocket,
    Puzzle,
    FileText,
    Grid,
    Calendar,
    Mail,
    Receipt,
    TrendingUp,
    Box,
    User,
    Book
} from "lucide-react";

export function cn(...inputs) {
    return twMerge(clsx(inputs));
}

export function formatAmount(amount, currency = "₦") {
    const formattedAmount = Math.abs(amount).toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });

    const sign = amount < 0 ? "-" : "";
    const amountWithCurrency = `${sign}${currency}${formattedAmount}`;

    return amountWithCurrency;
}

export function removeCommas(str) {
    return str?.replace(/,/g, "");
}

export function toCamelCase(str) {
    return str
        .replace(/(?:^\w|[A-Z]|\b\w|\s+)/g, (match, index) =>
            index === 0 ? match.toLowerCase() : match.toUpperCase()
        )
        .replace(/\s+/g, "");
}

export const camelToFlat = (c) => (
    (c = c.replace(/[A-Z]/g, " $&")), c[0].toUpperCase() + c.slice(1)
);

export function unCamelize(camelCaseStr) {
    return camelCaseStr
        .replace(/([a-z])([A-Z])/g, "$1 $2")
        .replace(/^./, (str) => str.toUpperCase());
}

export const capitalizeFirstLetter = (str) => {
    if (typeof str !== "string" || str.length === 0) {
        return str; // Return the input as is if it's not a string or is empty
    }
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

export function getInitials(fullName) {
    if (!fullName) return "";

    const names = fullName.split(" ");
    const initials = names.map((name) => name.charAt(0).toUpperCase()).join("");

    return initials;
}
export const getMonthName = (monthNumber, abbreviated = true) => {
    if (monthNumber < 1 || monthNumber > 12) return "";

    const date = new Date();
    date.setMonth(monthNumber - 1);

    const monthFormat = abbreviated ? "short" : "long";
    const monthName = date.toLocaleString("en-US", { month: monthFormat });

    return monthName.charAt(0).toUpperCase() + monthName.slice(1).toLowerCase();
};
export const formatNumber = (num) => {
    const formatter = new Intl.NumberFormat("en", {
        notation: "compact",
        compactDisplay: "short",
    });
    return formatter.format(num);
};

export const parseAchievements = (achievements) => {
    if (!achievements) return [];
    return achievements
        .split("\n")
        .map((line) => line.trim())
        .filter((line) => line) // remove empty lines
        .map((line) => line.replace(/^-\s*/, "")); // strip leading "- "
};

export const splitToList = (text) => text
    .split("\n")
    .filter(line => line.trim().startsWith("-"))
    .map(line => line.replace(/^-+\s*/, "").trim());


export const formatDateDiff = (startDate, endDate) => {
    const start = moment(startDate);
    const end = moment(endDate);

    const years = end.diff(start, "years");
    const months = end.diff(start.clone().add(years, "years"), "months");

    const yearLabel = years > 0 ? `${years}yr${years > 1 ? "s" : ""}` : "";
    const monthLabel = months > 0 ? `${months}mo${months > 1 ? "s" : ""}` : "";

    return [yearLabel, monthLabel].filter(Boolean).join(" ");
}

function toNumber(val) {
    return val === "" || val == null ? null : Number(val);
}

export function buildPayload(values, isDraft = false) {

    return {
        title: values?.title,
        position: values?.type,                     // frontend calls it "type"
        location: values?.location_type,
        time: values?.time_requirement,
        description: values?.description,
        degree: values?.degree || "",

        show_pay: values?.show_pay,
        pay_type: values?.pay_type,
        pay_rate: values?.pay_rate,
        min_pay: toNumber(values?.min_pay),
        max_pay: toNumber(values?.max_pay),
        amount: toNumber(values?.amount),
        currency: values?.currency,

        compensation: values?.compensation || [],
        perks: values?.perks || [],
        benefits: values?.benefits || [],
        skills: values?.skills || [],

        number_of_hires: Number(values?.number_of_hires),
        docs: values?.docs || [],

        application_start_date: values?.application_start_date,
        application_end_date: values?.application_end_date,
        application_method: values?.application_method,
        application_link: values?.application_link || "",
        contact_email: values?.contact_email || "",
        instructions: values?.instructions || "",

        is_draft: Boolean(isDraft)
    };
}

const currencySymbols = {
    USD: "$",
    EUR: "€",
    NGN: "₦",
};

export function formatCurrency(code) {
    return currencySymbols[code] || code; // fallback to code if missing
}

export function formatSalary(job) {
    if (!job) return "";

    const { pay_type, currency, min_pay, max_pay, amount, pay_rate } = job;

    // unpaid jobs
    if (pay_type === "un-paid" || pay_type === "unpaid") {
        return "Unpaid";
    }

    // exact salary (single amount)
    if (pay_type === "exact") {
        return `${formatCurrency(currency)}${Number(amount).toLocaleString()}`;
    }

    // custom range (min–max)
    if (pay_type === "custom") {
        const min = Number(min_pay).toLocaleString();
        const max = Number(max_pay).toLocaleString();
        return `${formatCurrency(currency)}${min} - ${formatCurrency(currency)}${max} per ${pay_rate}`;
    }

    // fallback if something odd slips in
    return "";
}

export const toDateTimeLocal = (isoString) => {
    const date = new Date(isoString);

    const pad = (n) => String(n).padStart(2, '0');

    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
};

export const splitPhone = (value) => {
    const match = value.match(/^\+(\d{1,3})(\d+)$/);

    if (!match) return { code: "", number: "" };

    return {
        code: `+${match[1]}`,
        number: match[2]
    };
};


export const iconMap = {
    "bar-chart": BarChart,
    "briefcase": Briefcase,
    "clipboard": Clipboard,
    "users": Users,
    "smartphone": Smartphone,
    "rocket": Rocket,
    "puzzle": Puzzle,
    "file-text": FileText,
    "grid": Grid,
    "calendar": Calendar,
    "mail": Mail,
    "receipt": Receipt,
    "trending-up": TrendingUp,
    "box": Box,
    "user": User,
    "book": Book
}