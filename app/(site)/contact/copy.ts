import type { Locale } from "@/lib/locale";

export type ContactCopy = {
  header: {
    titleLine1: string;
    titleLine2: string;
    description: string;
  };
  details: {
    mapTitle: string;
    visitLabel: string;
    callLabel: string;
    emailLabel: string;
    address: string;
  };
  form: {
    title: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    topicEmpty: string;
    topicPlaceholder: string;
    topicOptions: {
      packages: string;
      materials: string;
      custom: string;
      other: string;
    };
    messagePlaceholder: string;
    submitLabel: string;
    successMessage: string;
    errorMessage: string;
  };
  faq: {
    title: string;
    items: { q: string; a: string }[];
  };
};

export const CONTACT_COPY: Record<Locale, ContactCopy> = {
  en: {
    header: {
      titleLine1: "Let's Start Your",
      titleLine2: "Himalayan Journey",
      description:
        "Have questions about a trek? Need a custom itinerary? Our team of experts is ready to help you plan the adventure of a lifetime.",
    },
    details: {
      mapTitle: "Altigo Himalayan Treks Office Location",
      visitLabel: "Visit Us",
      callLabel: "Call Us",
      emailLabel: "Email Us",
      address: "Thamel Area - Yapikhya Marg, Kathmandu",
    },
    form: {
      title: "Send a Message",
      namePlaceholder: "Your Name",
      emailPlaceholder: "Your Email",
      topicEmpty: "Choose one",
      topicPlaceholder: "Select a Topic",
      topicOptions: {
        packages: "Packages",
        materials: "Materials",
        custom: "Custom Itinerary",
        other: "Other topics",
      },
      messagePlaceholder: "Tell us about your plans...",
      submitLabel: "Send Message",
      successMessage: "Message sent! Our experts will reach out shortly.",
      errorMessage: "Failed to send message. Please try again later.",
    },
    faq: {
      title: "Common Questions",
      items: [
        {
          q: "What is the best time for Himalayan trekking?",
          a: "The best trekking seasons are Spring (March to May) and Autumn (September to November) when skies are clear and temperatures are moderate.",
        },
        {
          q: "Do I need insurance for high-altitude treks?",
          a: "Yes, comprehensive travel insurance that covers emergency helicopter evacuation up to 6,000m is mandatory for all our treks.",
        },
        {
          q: "Can I customize a private trekking itinerary?",
          a: "Absolutely. We specialize in custom itineraries. Mention your needs in the contact form or message us on WhatsApp.",
        },
        {
          q: "Are the treks suitable for beginners?",
          a: "We offer easy to challenging treks. Ghorepani Poon Hill is great for beginners, while Everest Base Camp requires stronger stamina.",
        },
      ],
    },
  },
  es: {
    header: {
      titleLine1: "Comencemos tu",
      titleLine2: "Aventura en el Himalaya",
      description:
        "¿Tienes preguntas sobre un trekking? ¿Necesitas un itinerario a medida? Nuestro equipo de expertos está listo para ayudarte a planear la aventura de tu vida.",
    },
    details: {
      mapTitle: "Ubicación de la oficina de Altigo Himalayan Treks",
      visitLabel: "Visítanos",
      callLabel: "Llámanos",
      emailLabel: "Escríbenos",
      address: "Zona Thamel - Yapikhya Marg, Katmandú",
    },
    form: {
      title: "Envíanos un mensaje",
      namePlaceholder: "Tu nombre",
      emailPlaceholder: "Tu correo",
      topicEmpty: "Elige una opción",
      topicPlaceholder: "Selecciona un tema",
      topicOptions: {
        packages: "Paquetes",
        materials: "Materiales",
        custom: "Itinerario a medida",
        other: "Otros temas",
      },
      messagePlaceholder: "Cuéntanos tus planes...",
      submitLabel: "Enviar mensaje",
      successMessage: "¡Mensaje enviado! Nuestro equipo se pondrá en contacto pronto.",
      errorMessage: "No se pudo enviar el mensaje. Inténtalo más tarde.",
    },
    faq: {
      title: "Preguntas frecuentes",
      items: [
        {
          q: "¿Cuál es la mejor época para hacer trekking en el Himalaya?",
          a: "Las mejores temporadas son primavera (marzo a mayo) y otoño (septiembre a noviembre), con cielos despejados y temperaturas moderadas.",
        },
        {
          q: "¿Necesito seguro para trekkings de gran altitud?",
          a: "Sí. Es obligatorio un seguro de viaje completo que cubra evacuación en helicóptero hasta 6.000 m.",
        },
        {
          q: "¿Puedo personalizar un itinerario privado de trekking?",
          a: "Claro. Nos especializamos en itinerarios a medida. Indica tus necesidades en el formulario o escríbenos por WhatsApp.",
        },
        {
          q: "¿Los trekkings son aptos para principiantes?",
          a: "Ofrecemos rutas de fáciles a exigentes. Ghorepani Poon Hill es ideal para principiantes, mientras que el Campo Base del Everest requiere más resistencia.",
        },
      ],
    },
  },
  zh: {
    header: {
      titleLine1: "开启你的",
      titleLine2: "喜马拉雅之旅",
      description: "想咨询徒步行程？需要定制路线？我们的专家团队随时帮你规划一生难忘的冒险。",
    },
    details: {
      mapTitle: "Altigo Himalayan Treks 办公室位置",
      visitLabel: "来访我们",
      callLabel: "致电我们",
      emailLabel: "发送邮件",
      address: "泰米尔区 - Yapikhya Marg, 加德满都",
    },
    form: {
      title: "发送消息",
      namePlaceholder: "你的姓名",
      emailPlaceholder: "你的邮箱",
      topicEmpty: "请选择",
      topicPlaceholder: "选择主题",
      topicOptions: {
        packages: "线路套餐",
        materials: "装备物资",
        custom: "定制行程",
        other: "其他主题",
      },
      messagePlaceholder: "告诉我们你的计划...",
      submitLabel: "发送消息",
      successMessage: "消息已发送！我们的团队将尽快联系你。",
      errorMessage: "发送失败，请稍后再试。",
    },
    faq: {
      title: "常见问题",
      items: [
        {
          q: "喜马拉雅徒步的最佳季节是什么时候？",
          a: "最佳季节是春季（3–5月）和秋季（9–11月），天气晴朗、气温适中。",
        },
        {
          q: "高海拔徒步需要保险吗？",
          a: "需要。必须具备涵盖最高 6000 米紧急直升机撤离的综合旅行保险。",
        },
        {
          q: "可以定制私人徒步行程吗？",
          a: "当然可以。我们专注于定制行程。请在表单中说明需求或通过 WhatsApp 联系我们。",
        },
        {
          q: "路线适合初学者吗？",
          a: "我们提供从轻松到挑战的路线。Ghorepani Poon Hill 适合新手，而珠峰大本营需要更强体能。",
        },
      ],
    },
  },
};
