import type { StaticImageData } from "next/image"
import dialogflowCxImage from "@/public/courses/dialogflow-cx.png"
import dialogflowEsImage from "@/public/courses/dialogflow-es.png"
import voiceAiImage from "@/public/courses/voice-ai.png"

export interface Course {
    id: string
    title: string
    description: string
    image: StaticImageData
    url: string
    students?: number
    rating?: number
    reviews?: number
    isNew?: boolean
}

export const courses: Course[] = [
    {
        id: "voice-ai-course",
        title: "Master Voice AI Applications: GPT Live, WebRTC & Twilio",
        description: "Learn to build voice AI applications with GPT Live, WebRTC, and Twilio.",
        image: voiceAiImage,
        url: "https://www.udemy.com/course/master-voice-ai-applications-gpt-live-webrtc-twilio/?referralCode=AEE7B1B32EB6BD85DDCB",
        isNew: true
    },
    {
        id: "dialogflow-course",
        title: "Master Google Dialogflow ES: Build Smart Chatbots",
        description: "Learn to build chatbots using the Dialogflow ES, supported by Python.",
        image: dialogflowEsImage,
        url: "https://www.udemy.com/course/master-google-dialogflow-build-smart-chatbots",
        students: 70,
        rating: 4.6,
        reviews: 16
    },
    {
        id: "dialogflow-cx-course",
        title: "Master Dialogflow CX - Build Engaging Chatbots [2025]",
        description: "Learn to build chatbots using the Dialogflow CX, supported by Python and FastAPI.",
        image: dialogflowCxImage,
        url: "https://www.udemy.com/course/master-dialogflow-cx-build-engaging-chatbots-2025",
        students: 1206,
        rating: 4.2,
        reviews: 33
    }
]
