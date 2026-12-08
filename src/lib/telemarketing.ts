import type { SpeechLanguage } from "./speech-recognition";

export type TelemarketingScript = {
  id: string;
  title: string;
  duration: string;
  goal: string;
  text: string;
};

export const TELEMARKETING_SCRIPTS: TelemarketingScript[] = [
  {
    id: "cold-call-opener",
    title: "Cold Call Opener",
    duration: "30 sec",
    goal: "Introduce yourself and earn permission to continue.",
    text: "Hi, this is Jordan calling from BrightPath. Have I caught you at an okay time? I am reaching out because we help small teams make customer follow-up easier. I know this is an unexpected call, so could I take 30 seconds to explain why I thought it might be relevant? If it is not a fit, I will let you get back to your day.",
  },
  {
    id: "product-pitch",
    title: "Product Pitch",
    duration: "60 sec",
    goal: "Explain a clear benefit, then ask for a next step.",
    text: "Thanks for giving me a moment. BrightPath helps small teams keep customer follow-up organized, so fewer inquiries get lost between conversations. You can see what needs attention, set a reminder, and keep the context in one place. Teams use it to spend less time searching through messages and more time helping customers. I would be happy to show you how it works with a short, no-pressure walkthrough. Would a 15-minute demo next Tuesday or Wednesday work better for you?",
  },
  {
    id: "follow-up-call",
    title: "Follow-up Call",
    duration: "45 sec",
    goal: "Reconnect with permission and agree on a useful next step.",
    text: "Hi, this is Jordan from BrightPath. We spoke recently, and you asked me to call back this week. Is now still a convenient time? You mentioned that keeping track of customer follow-ups was taking extra time. I wanted to check whether that is still something you are looking to improve. If it is, we can set up a quick walkthrough and focus on your team's process. Would you prefer a short call later today or sometime tomorrow?",
  },
];

type ScriptId = (typeof TELEMARKETING_SCRIPTS)[number]["id"];
type TelemarketingLocale = {
  titles: Record<ScriptId, string>;
  goals: Record<ScriptId, string>;
  texts: Record<ScriptId, string>;
  objections: [string, string];
};

const localizedScripts: Record<"es" | "fr" | "de" | "pt", TelemarketingLocale> = {
  es: {
    titles: {
      "cold-call-opener": "Inicio de llamada en frío",
      "product-pitch": "Presentación del producto",
      "follow-up-call": "Llamada de seguimiento",
    },
    goals: {
      "cold-call-opener": "Preséntate y pide permiso para continuar.",
      "product-pitch": "Explica un beneficio claro y propone el siguiente paso.",
      "follow-up-call": "Retoma el contacto con permiso y acuerda un siguiente paso útil.",
    },
    texts: {
      "cold-call-opener": "Hola, soy Jordan y llamo de BrightPath. ¿Te viene bien hablar ahora? Te llamo porque ayudamos a equipos pequeños a organizar el seguimiento de sus clientes. Sé que esta llamada es inesperada, así que ¿puedo tomarme 30 segundos para explicarte por qué podría ser útil? Si no te interesa, te dejo continuar con tu día.",
      "product-pitch": "Gracias por dedicarme un momento. BrightPath ayuda a los equipos pequeños a organizar el seguimiento de clientes para que no se pierdan consultas entre conversaciones. Puedes ver qué necesita atención, programar recordatorios y mantener el contexto en un solo lugar. Así, los equipos pasan menos tiempo buscando mensajes y más tiempo atendiendo a sus clientes. Me gustaría enseñarte cómo funciona en una breve demostración, sin compromiso. ¿Te vendría mejor el martes o el miércoles que viene?",
      "follow-up-call": "Hola, soy Jordan de BrightPath. Hablamos hace poco y me pediste que te llamara esta semana. ¿Sigue siendo un buen momento? Comentaste que organizar el seguimiento de clientes te llevaba más tiempo del que querías. Quería saber si todavía te interesa mejorarlo. Si es así, podemos hacer una breve demostración centrada en el proceso de tu equipo. ¿Prefieres que te llame más tarde hoy o mañana?",
    },
    objections: ["Ahora estoy ocupado. ¿De qué se trata?", "¿Podrías enviarme un correo?"],
  },
  fr: {
    titles: {
      "cold-call-opener": "Ouverture d’appel à froid",
      "product-pitch": "Présentation du produit",
      "follow-up-call": "Appel de suivi",
    },
    goals: {
      "cold-call-opener": "Présentez-vous et demandez la permission de poursuivre.",
      "product-pitch": "Présentez un avantage clair et proposez la prochaine étape.",
      "follow-up-call": "Reprenez contact avec tact et convenez d’une prochaine étape utile.",
    },
    texts: {
      "cold-call-opener": "Bonjour, Jordan à l’appareil, de BrightPath. Est-ce que je vous dérange? Je vous appelle parce que nous aidons les petites équipes à mieux organiser le suivi de leurs clients. Je sais que mon appel est inattendu; puis-je prendre 30 secondes pour vous expliquer pourquoi cela pourrait vous intéresser? Si ce n’est pas pertinent, je vous laisse reprendre votre journée.",
      "product-pitch": "Merci de m’accorder un instant. BrightPath aide les petites équipes à organiser le suivi client afin qu’aucune demande ne se perde entre deux échanges. Vous voyez ce qui demande votre attention, programmez des rappels et gardez le contexte au même endroit. Les équipes passent ainsi moins de temps à chercher des messages et plus de temps à aider leurs clients. Je serais ravi de vous montrer le fonctionnement lors d’une courte démonstration, sans engagement. Mardi ou mercredi prochain vous conviendrait le mieux?",
      "follow-up-call": "Bonjour, Jordan de BrightPath. Nous avons échangé récemment et vous m’aviez demandé de vous rappeler cette semaine. Est-ce toujours un bon moment? Vous m’aviez dit que le suivi des clients vous prenait du temps. Je voulais vérifier si vous souhaitiez toujours améliorer ce point. Si oui, nous pouvons organiser une courte démonstration adaptée au fonctionnement de votre équipe. Préférez-vous un appel plus tard aujourd’hui ou demain?",
    },
    objections: ["Je suis occupé. De quoi s’agit-il?", "Pourriez-vous m’envoyer un courriel?"],
  },
  de: {
    titles: {
      "cold-call-opener": "Einstieg ins Kaltakquisegespräch",
      "product-pitch": "Produktvorstellung",
      "follow-up-call": "Nachfassanruf",
    },
    goals: {
      "cold-call-opener": "Stellen Sie sich vor und fragen Sie, ob Sie fortfahren dürfen.",
      "product-pitch": "Nennen Sie einen klaren Vorteil und schlagen Sie den nächsten Schritt vor.",
      "follow-up-call": "Knüpfen Sie höflich an und vereinbaren Sie einen sinnvollen nächsten Schritt.",
    },
    texts: {
      "cold-call-opener": "Guten Tag, hier ist Jordan von BrightPath. Passt es Ihnen gerade? Ich rufe an, weil wir kleinen Teams helfen, die Kundenkommunikation besser nachzuverfolgen. Ich weiß, dass mein Anruf überraschend kommt. Darf ich mir 30 Sekunden nehmen und erklären, warum das für Sie interessant sein könnte? Wenn es nicht passt, lasse ich Sie gern weiterarbeiten.",
      "product-pitch": "Vielen Dank für Ihre Zeit. BrightPath hilft kleinen Teams, Kundenanfragen und Rückmeldungen zu organisieren, damit zwischen Gesprächen nichts verloren geht. Sie sehen, was Aufmerksamkeit braucht, können Erinnerungen setzen und behalten den Zusammenhang an einem Ort. So suchen Teams weniger in Nachrichten und können sich stärker um ihre Kunden kümmern. Gern zeige ich Ihnen das in einer kurzen, unverbindlichen Demo. Würde Ihnen nächsten Dienstag oder Mittwoch besser passen?",
      "follow-up-call": "Guten Tag, Jordan von BrightPath. Wir hatten kürzlich gesprochen und Sie hatten mich gebeten, diese Woche noch einmal anzurufen. Passt es gerade? Sie hatten erwähnt, dass die Nachverfolgung von Kundenanfragen zusätzliche Zeit kostet. Ich wollte fragen, ob Sie das weiterhin verbessern möchten. Wenn ja, können wir eine kurze Vorstellung vereinbaren, die sich an Ihrem Team orientiert. Passt es Ihnen heute später oder morgen besser?",
    },
    objections: ["Ich bin gerade beschäftigt. Worum geht es?", "Könnten Sie mir eine E-Mail schicken?"],
  },
  pt: {
    titles: {
      "cold-call-opener": "Abertura de ligação fria",
      "product-pitch": "Apresentação do produto",
      "follow-up-call": "Ligação de acompanhamento",
    },
    goals: {
      "cold-call-opener": "Apresente-se e peça permissão para continuar.",
      "product-pitch": "Explique um benefício claro e proponha o próximo passo.",
      "follow-up-call": "Retome o contato com respeito e combine um próximo passo útil.",
    },
    texts: {
      "cold-call-opener": "Olá, aqui é Jordan da BrightPath. Você pode falar agora? Estou ligando porque ajudamos equipes pequenas a organizar o acompanhamento de clientes. Sei que esta ligação é inesperada, então posso usar 30 segundos para explicar por que isso pode ser relevante? Se não fizer sentido, deixo você voltar ao seu dia.",
      "product-pitch": "Obrigado por me atender por um momento. A BrightPath ajuda equipes pequenas a organizar o acompanhamento dos clientes, para que nenhuma solicitação se perca entre conversas. Você vê o que precisa de atenção, define lembretes e mantém o contexto em um só lugar. Assim, a equipe passa menos tempo procurando mensagens e mais tempo ajudando os clientes. Posso mostrar como funciona em uma demonstração rápida e sem compromisso. Terça ou quarta-feira que vem seria melhor para você?",
      "follow-up-call": "Olá, aqui é Jordan da BrightPath. Conversamos recentemente e você pediu que eu retornasse esta semana. Ainda é um bom momento? Você comentou que acompanhar os clientes estava tomando mais tempo do que gostaria. Queria saber se ainda pretende melhorar esse processo. Se sim, podemos marcar uma demonstração rápida focada na rotina da sua equipe. Você prefere conversar mais tarde hoje ou amanhã?",
    },
    objections: ["Estou ocupado agora. Sobre o que é?", "Você pode me enviar um e-mail?"],
  },
};

function getTelemarketingLocale(language: SpeechLanguage): TelemarketingLocale | null {
  if (language.startsWith("es-")) return localizedScripts.es;
  if (language === "fr-FR") return localizedScripts.fr;
  if (language === "de-DE") return localizedScripts.de;
  if (language === "pt-BR") return localizedScripts.pt;
  return null;
}

export function getTelemarketingScripts(language: SpeechLanguage): TelemarketingScript[] {
  const locale = getTelemarketingLocale(language);
  if (!locale) return TELEMARKETING_SCRIPTS;
  return TELEMARKETING_SCRIPTS.map((script) => ({
    ...script,
    title: locale.titles[script.id],
    goal: locale.goals[script.id],
    text: locale.texts[script.id],
  }));
}

type CallerRoleplayLabels = {
  title: string;
  enabled: string;
  disabled: string;
};

const callerRoleplayLabels: Record<"en" | "es" | "fr" | "de" | "pt", CallerRoleplayLabels> = {
  en: {
    title: "Caller roleplay",
    enabled: "Automatic customer turns",
    disabled: "Practice your script solo",
  },
  es: {
    title: "Simulación de llamada",
    enabled: "Turnos automáticos del cliente",
    disabled: "Practica el guion por tu cuenta",
  },
  fr: {
    title: "Simulation d’appel",
    enabled: "Réponses automatiques du client",
    disabled: "Entraînez-vous seul avec votre script",
  },
  de: {
    title: "Anruf-Rollenspiel",
    enabled: "Automatische Kundeneinwände",
    disabled: "Üben Sie Ihr Skript allein",
  },
  pt: {
    title: "Simulação de chamada",
    enabled: "Respostas automáticas do cliente",
    disabled: "Pratique o roteiro por conta própria",
  },
};

export function getCallerRoleplayLabels(language: SpeechLanguage): CallerRoleplayLabels {
  if (language.startsWith("es-")) return callerRoleplayLabels.es;
  if (language === "fr-FR") return callerRoleplayLabels.fr;
  if (language === "de-DE") return callerRoleplayLabels.de;
  if (language === "pt-BR") return callerRoleplayLabels.pt;
  return callerRoleplayLabels.en;
}

export const CALLER_OBJECTIONS = [
  {
    id: "busy",
    prompt: "I'm busy right now. What is this about?",
  },
  {
    id: "email",
    prompt: "Could you send me an email instead?",
  },
] as const;

export type CallerObjection = (typeof CALLER_OBJECTIONS)[number];

export function getCallerObjections(language: SpeechLanguage): CallerObjection[] {
  const locale = getTelemarketingLocale(language);
  if (!locale) return CALLER_OBJECTIONS.map((objection) => ({ ...objection }));
  return [
    { id: "busy", prompt: locale.objections[0] },
    { id: "email", prompt: locale.objections[1] },
  ];
}

export function scoreObjectionResponse(response: string): boolean {
  const normalized = response.toLowerCase();
  const acknowledges =
    /\b(understand|sure|no problem|of course|absolutely|certainly|thanks|appreciate|hear you|that's fair)\b/u.test(
      normalized,
    );
  const respondsOrAsks =
    /\b(brief|quick|email|send|when|what time|later|tomorrow|today|minute|respect|schedule|follow up)\b/u.test(
      normalized,
    );
  return acknowledges && respondsOrAsks;
}

export function hasCallToAction(transcript: string): boolean {
  return /\b(book|schedule|demo|meeting|walkthrough|next step|calendar|available|follow up|call back|would you|could we|does .* work)\b/iu.test(
    transcript,
  );
}

export function getCallTone(wordsPerMinute: number, transcript: string): "Too fast" | "Too pushy" | "Good" {
  if (/\b(buy now|only today|you have to|guaranteed|no choice)\b/iu.test(transcript)) {
    return "Too pushy";
  }
  if (wordsPerMinute > 165) return "Too fast";
  return "Good";
}