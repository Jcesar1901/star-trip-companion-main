import tourKayak from "@/assets/tour-kayak.jpg";
import tourHiking from "@/assets/tour-hiking.jpg";
import tourSnorkel from "@/assets/tour-snorkel.jpg";
import tourCatamaran from "@/assets/tour-catamaran.jpg";

export interface Tour {
  id: string;
  name: string;
  company: string;
  difficulty: "Fácil" | "Moderado" | "Difícil";
  image: string;
  description: string;
  activityTime: string;
  hotelDepartureTime: string;
  voucherCode: string;
  whatToBring: string[];
  mapsUrl: string;
}

export interface TripDay {
  date: string;
  dayOfWeek: string;
  tours: Tour[];
}

export interface Reservation {
  id: string;
  clientName: string;
  reservationCode: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  tripDays: TripDay[];
}

export const mockReservation: Reservation = {
  id: "RSV-2026-0847",
  clientName: "Marina Costa Silva",
  reservationCode: "STAR-0847",
  checkIn: "01/06/2026",
  checkOut: "05/06/2026",
  guests: 2,
  tripDays: [
    {
      date: "01 Junho",
      dayOfWeek: "Domingo",
      tours: [
        {
          id: "t1",
          name: "Caiaque no Rio Formoso",
          company: "Aventura Eco Tours",
          difficulty: "Moderado",
          image: tourKayak,
          description: "Navegue pelas águas cristalinas do Rio Formoso em um caiaque, passando por matas ciliares e formações rochosas únicas. Uma experiência inesquecível de contato com a natureza.",
          activityTime: "09:00 - 12:00",
          hotelDepartureTime: "08:15",
          voucherCode: "VCH-KYK-2026-001",
          whatToBring: ["Protetor solar", "Roupas leves", "Tênis aquático", "Câmera à prova d'água"],
          mapsUrl: "https://maps.google.com/?q=Rio+Formoso",
        },
      ],
    },
    {
      date: "02 Junho",
      dayOfWeek: "Segunda-feira",
      tours: [
        {
          id: "t2",
          name: "Trilha do Mirante",
          company: "Serra Verde Expedições",
          difficulty: "Difícil",
          image: tourHiking,
          description: "Trilha de nível avançado com vista panorâmica para o oceano. O percurso passa por mata atlântica densa e chega ao mirante com 450m de altitude.",
          activityTime: "06:30 - 11:00",
          hotelDepartureTime: "05:45",
          voucherCode: "VCH-TRL-2026-002",
          whatToBring: ["Bota de trilha", "Mochila hidratação", "Repelente", "Lanche leve"],
          mapsUrl: "https://maps.google.com/?q=Mirante+Serra",
        },
        {
          id: "t3",
          name: "Mergulho com Snorkel",
          company: "Blue Ocean Dive",
          difficulty: "Fácil",
          image: tourSnorkel,
          description: "Mergulho de superfície em recifes de coral com acompanhamento de instrutor certificado. Ideal para iniciantes e toda a família.",
          activityTime: "14:00 - 16:30",
          hotelDepartureTime: "13:20",
          voucherCode: "VCH-SNK-2026-003",
          whatToBring: ["Roupa de banho", "Toalha", "Protetor solar biodegradável"],
          mapsUrl: "https://maps.google.com/?q=Recife+Coral",
        },
      ],
    },
    {
      date: "03 Junho",
      dayOfWeek: "Terça-feira",
      tours: [
        {
          id: "t4",
          name: "Passeio de Catamarã ao Pôr do Sol",
          company: "Sunset Sails",
          difficulty: "Fácil",
          image: tourCatamaran,
          description: "Navegação em catamarã pela costa com open bar e petiscos artesanais. Desfrute do pôr do sol mais bonito da região enquanto navega por águas calmas.",
          activityTime: "16:00 - 19:00",
          hotelDepartureTime: "15:15",
          voucherCode: "VCH-CAT-2026-004",
          whatToBring: ["Roupas confortáveis", "Agasalho leve", "Câmera"],
          mapsUrl: "https://maps.google.com/?q=Marina+Sunset",
        },
      ],
    },
    {
      date: "04 Junho",
      dayOfWeek: "Quarta-feira",
      tours: [],
    },
  ],
};
