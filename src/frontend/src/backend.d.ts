import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Booking {
    serviceType: string;
    name: string;
    submittedAt: bigint;
    preferredDateTime: bigint;
    message: string;
    address: string;
    phone: string;
}
export interface ContactMessage {
    name: string;
    submittedAt: bigint;
    email: string;
    message: string;
    phone: string;
}
export interface backendInterface {
    getAllBookings(): Promise<Array<Booking>>;
    getAllContactMessages(): Promise<Array<ContactMessage>>;
    getBookingCount(): Promise<bigint>;
    getContactCount(): Promise<bigint>;
    ping(): Promise<string>;
    submitBooking(booking: Booking): Promise<void>;
    submitContactMessage(contact: ContactMessage): Promise<void>;
}
