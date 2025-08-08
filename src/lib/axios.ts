import axios from 'axios';
import { config } from '../config';

declare global {
    interface TelegramUser {
        id: number;
        first_name: string;
        last_name?: string;
        username?: string;
        photo_url?: string;
        language_code?: string;
    }

    interface WebApp {
        initData: string;
        initDataUnsafe: {
            query_id: string;
            user: TelegramUser;
            chat: any;
            recipient: any;
            sender: any;
            message: any;
            inline_message_id: string;
        };
        version: string;
        ready: () => void;
        getUser: () => TelegramUser;
        getChat: () => any;
        getRecipient: () => any;
        getSender: () => any;
        sendData: (data: string) => void;
        close: () => void;
    }

    interface Window {
        Telegram: {
            WebApp: WebApp;
        };
    }
}



// Create an Axios instance
export const apiClient = axios.create({
    baseURL: config.API_URL,
    headers: {
        'Authorization': 'twa ' + (localStorage.getItem("token") !== '' && localStorage.getItem("token") !== null ? localStorage.getItem("token") : window.Telegram.WebApp.initData)
    }
});