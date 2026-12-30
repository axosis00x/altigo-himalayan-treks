import type { BlogPostRecord } from "@/lib/blog";

const SOURCES = {
  wikipedia: "https://en.wikipedia.org/wiki/August_2026_Nepal_floods",
  glaciers: "https://www.antarcticglaciers.org/2026/08/august-2026-nepal-tibet-floods/",
  uk: "https://www.gov.uk/foreign-travel-advice/nepal/safety-and-security",
  us: "https://travel.state.gov/content/tsg_aem/us/en/home/international-travel/travel-advisories/destination.npl.html",
  langtang: "https://www.spadehimalaya.com/blog/langtang-trek-conditions/",
  routes: "https://himalayan360.com/is-nepal-safe-to-trek-after-the-2026-flood/",
  taan: "https://www.swotahtravel.com/blogs/nepal-flood-2026-trekking-update",
  fund: "https://pmdrf.nchl.com.np",
};

/** Check the route statuses again when you edit this post, and set `updatedAt`. */
export const floodPost: BlogPostRecord = {
  slug: "nepal-flood-2026-trekking-update",
  image: "/blog/nepal-flood-2026.webp",
  author: "Altigo Editorial Team",
  publishedAt: "2026-12-30",
  readTime: "6 min read",
  featured: true,
  locales: {
    en: {
      title: "Nepal Flood 2026: Which Treks Are Open and Which Aren't",
      excerpt:
        "The 26 August 2026 flood devastated one river valley in Rasuwa. Everest, Annapurna and Mustang were outside its path. Langtang has reopened from a new starting point, but the road through Syabrubesi has not fully recovered.",
      category: "Travel update",
      seoDescription:
        "Nepal flood 2026 trekking update: what happened in Rasuwa on 26 August, which treks are open, and what has changed for Langtang, Manaslu and Tibet trips.",
      imageAlt: "Security camera view of the flood reaching the Gyirong border port on 26 August 2026",
      sections: [
        {
          heading: "What happened on 26 August 2026",
          paragraphs: [
            `At 08:37 on 26 August, a huge mass of ice and rock broke away on the north side of Langtang Lirung. It became a debris flood that ran about 72 km down the Bhote Koshi and Trishuli rivers, through Rasuwagadhi, Timure, Syabrubesi, Betrawati and Trishuli Bazaar.`,
            `Figures reported on 3 December put the toll in Nepal at 5,366 people dead and 1,370 missing, with more deaths across the border in Tibet ([Wikipedia summary](${SOURCES.wikipedia})). Around 7,570 homes were destroyed. Our thoughts are with every family in Rasuwa, Nuwakot and the other districts still living with this loss.`,
            `Early reports blamed an earthquake or a bursting glacial lake. Scientists now point to the [ice and rock avalanche itself](${SOURCES.glaciers}), which also blocked a river for a time before the water broke through.`,
          ],
        },
        {
          heading: "Which Nepal treks are open after the flood?",
          paragraphs: [
            "The flood followed one river system. Most trekking regions drain into different rivers, so its water never reached them. This is the latest status we could find for each route, with the date of the report where it matters.",
          ],
          table: {
            columns: ["Trek", "Status"],
            rows: [
              [
                "[Everest Base Camp](/destinations/everest-base-camp) and [Gokyo](/destinations/everest-gokyo-cho-la)",
                "Open. Not affected by the flood.",
              ],
              [
                "[Annapurna Circuit](/destinations/annapurna-circuit) and [Poon Hill](/destinations/poon-hill)",
                "Open. Not affected by the flood. Snow and landslides in late September closed parts of the circuit for a short time.",
              ],
              [
                "[Nar Phu Valley](/destinations/nar-phu-valley-jomsom)",
                "Ask first. It was listed as closed on 7 October after the September storms, and we haven't found a later notice.",
              ],
              [
                "[Upper Mustang](/destinations/upper-mustang) and [Lower Dolpo](/destinations/lower-dolpo-trek)",
                "Open. Outside the flood's path. The Beni–Jomsom road to Mustang was still being repaired in mid-October, so check it before you travel.",
              ],
              [
                "Manaslu Circuit and [Tsum Valley](/destinations/sacred-valley-ruby-valley)",
                "Open since 25 October, after repairs to damage from a separate flood on 11 October.",
              ],
              [
                "Langtang Valley and Gosaikunda",
                "Open since October, starting from Dhunche or Thulo Syabru.",
              ],
              [
                "Tamang Heritage Trail",
                "Partly open. Syabrubesi had only a footbridge on 1 December, and the road north to Timure was cut.",
              ],
              ["Tibet by road via Rasuwagadhi", "Closed. The border crossing was destroyed."],
            ],
          },
        },
        {
          heading: "Is the Langtang trek open?",
          paragraphs: [
            `Yes, but not from the usual place. The trail from Lama Hotel to Langtang village and Kyanjin Gompa was outside the flood's path. What was lost was the way in: Syabrubesi, where most itineraries begin, and the road and bridges around it.`,
            `A new bridge at Betrawati opened to vehicles on 11 October, so the road reaches Dhunche and Thulo Syabru again. The Trekking Agencies' Association of Nepal then [declared Langtang, Kyanjin and Gosaikunda open](${SOURCES.taan}). Treks now join the valley trail from Thulo Syabru. [Reports from 1 December](${SOURCES.langtang}) said the road bridge at Syabrubesi was still being built.`,
            "Our own [Langtang Valley trek](/destinations/langtang-valley) is planned around Syabrubesi, so we are not taking bookings for it at the moment. If you had your heart set on Langtang, [write to us](/contact) and we will tell you honestly what is possible for your dates.",
          ],
        },
        {
          heading: "What official travel advice says",
          paragraphs: [
            `The [US State Department](${SOURCES.us}) rates Nepal Level 2, "Exercise Increased Caution". It also says not to travel to the Rasuwagadhi–Timure–Syafrubesi area for any reason. The [UK Foreign Office](${SOURCES.uk}) describes widespread damage in Rasuwa and says Gorkha, Nuwakot and Dhading were affected too.`,
            "Read your own government's advice before you book, and again before you fly. Travel insurance often excludes places your government tells you to avoid.",
          ],
        },
        {
          heading: "Planning a trek in 2027",
          paragraphs: ["Most trips need no change. These checks will save you trouble:"],
          list: [
            "Look at where your itinerary starts. If it says Syabrubesi, ask your agency for the current plan.",
            "Allow extra time for road travel. Repairs were still slowing the Kathmandu–Pokhara highway in the autumn.",
            "Keep a spare day at the end of your trip, before your international flight.",
            "Make sure your insurance covers trekking at your highest altitude and helicopter evacuation. Our [permits, insurance and safety guide](/blog/permits-insurance-and-safety-basics-for-first-time-trekkers) explains the basics.",
            "Choose your season with care. Floods and landslides are most likely from June to September. See the [best time for trekking in Nepal](/blog/best-time-for-nepal-trekking).",
          ],
        },
        {
          heading: "Good alternatives to Langtang",
          paragraphs: [
            "If you wanted a shorter trek with big views, [Poon Hill](/packages/poon-hill) is the easiest swap. For a longer route over a high pass, look at the [Annapurna Semi-Circuit](/packages/annapurna-semi-circuit). Neither goes near the flooded valley. You can compare every route on our [trek map](/destinations), where the flooded area is marked in orange.",
          ],
        },
        {
          heading: "How you can help",
          paragraphs: [
            `Nepal's government collects donations through the [Prime Minister's Disaster Relief Fund](${SOURCES.fund}). Visiting helps as well: a trek pays guides, porters, drivers and family-run lodges directly. Please don't travel to the damaged villages to look around while people are still rebuilding.`,
          ],
        },
        {
          heading: "Common questions",
          paragraphs: [],
          faqs: [
            [
              "Is it safe to trek in Nepal after the 2026 flood?",
              "The main routes outside Rasuwa were not hit by the August flood and are running. Every Himalayan trek carries some risk from weather, altitude and landslides, so go with a licensed guide and check conditions just before you leave.",
            ],
            [
              "Was Everest Base Camp affected by the flood?",
              "No. The Everest region lies in a different river system, far to the east of the flooded valley.",
            ],
            [
              "Was Kathmandu flooded?",
              "The August flood ran down the Trishuli valley, which is northwest of Kathmandu. It did not pass through the city.",
            ],
            [
              "Can I travel from Kathmandu to Tibet by road?",
              "Not through Rasuwagadhi. The crossing was destroyed and we have found no reopening date.",
            ],
          ],
        },
        {
          heading: "Sources",
          paragraphs: [
            "Conditions change quickly. We checked these pages on 30 December 2026; some of their information is older.",
          ],
          list: [
            `[August 2026 Nepal floods, Wikipedia](${SOURCES.wikipedia})`,
            `[Cause of the flood, AntarcticGlaciers.org](${SOURCES.glaciers})`,
            `[Nepal travel advice, UK Foreign Office](${SOURCES.uk})`,
            `[Nepal travel advisory, US State Department](${SOURCES.us})`,
            `[Route status, Himalayan 360](${SOURCES.routes})`,
            `[Trekking association advisory, Swotah Travel](${SOURCES.taan})`,
            `[Langtang conditions in December, Spade Himalaya](${SOURCES.langtang})`,
          ],
        },
      ],
    },
    es: {
      title: "Inundación en Nepal 2026: qué rutas de trekking están abiertas",
      excerpt:
        "La inundación del 26 de agosto de 2026 devastó un valle fluvial en Rasuwa. Everest, Annapurna y Mustang quedaron fuera de su paso. Langtang ha reabierto con un nuevo punto de partida, pero el acceso por Syabrubesi aún no se ha recuperado del todo.",
      category: "Aviso de viaje",
      seoDescription:
        "Inundación en Nepal 2026: qué pasó en Rasuwa el 26 de agosto, qué rutas de trekking están abiertas y qué cambia para Langtang, Manaslu y el Tíbet.",
      imageAlt: "Imagen de una cámara de seguridad: la riada llega al puesto fronterizo de Gyirong el 26 de agosto de 2026",
      sections: [
        {
          heading: "Qué ocurrió el 26 de agosto de 2026",
          paragraphs: [
            `A las 08:37 del 26 de agosto, una enorme masa de hielo y roca se desprendió en la cara norte del Langtang Lirung. Se convirtió en una riada de escombros que recorrió unos 72 km por los ríos Bhote Koshi y Trishuli, pasando por Rasuwagadhi, Timure, Syabrubesi, Betrawati y Trishuli Bazaar.`,
            `Las cifras publicadas el 3 de diciembre hablan de 5.366 muertos y 1.370 desaparecidos en Nepal, además de más víctimas en el Tíbet ([resumen en Wikipedia](${SOURCES.wikipedia})). Unas 7.570 viviendas quedaron destruidas. Acompañamos en el dolor a las familias de Rasuwa, Nuwakot y los demás distritos afectados.`,
            `Al principio se habló de un terremoto o de la rotura de un lago glaciar. Los científicos apuntan ahora a la propia [avalancha de hielo y roca](${SOURCES.glaciers}), que además bloqueó un río durante un tiempo hasta que el agua se abrió paso.`,
          ],
        },
        {
          heading: "¿Qué rutas de trekking están abiertas?",
          paragraphs: [
            "La inundación siguió un solo sistema fluvial. La mayoría de las regiones de trekking pertenecen a otras cuencas, así que el agua no llegó a ellas. Este es el estado más reciente que hemos encontrado para cada ruta.",
          ],
          table: {
            columns: ["Ruta", "Estado"],
            rows: [
              [
                "[Campo Base del Everest](/destinations/everest-base-camp) y [Gokyo](/destinations/everest-gokyo-cho-la)",
                "Abierta. No afectada por la inundación.",
              ],
              [
                "[Circuito de Annapurna](/destinations/annapurna-circuit) y [Poon Hill](/destinations/poon-hill)",
                "Abierta. No afectada por la inundación. La nieve y los deslizamientos de finales de septiembre cerraron partes del circuito por poco tiempo.",
              ],
              [
                "[Valle de Nar Phu](/destinations/nar-phu-valley-jomsom)",
                "Consulta antes. Figuraba como cerrada el 7 de octubre tras las tormentas de septiembre y no hemos encontrado un aviso posterior.",
              ],
              [
                "[Upper Mustang](/destinations/upper-mustang) y [Lower Dolpo](/destinations/lower-dolpo-trek)",
                "Abierta. Fuera del paso de la inundación. A mediados de octubre la carretera Beni–Jomsom hacia Mustang seguía en obras; confírmala antes de viajar.",
              ],
              [
                "Circuito de Manaslu y [valle de Tsum](/destinations/sacred-valley-ruby-valley)",
                "Abierta desde el 25 de octubre, tras reparar los daños de otra inundación el 11 de octubre.",
              ],
              [
                "Valle de Langtang y Gosaikunda",
                "Abierta desde octubre, con salida desde Dhunche o Thulo Syabru.",
              ],
              [
                "Tamang Heritage Trail",
                "Abierta en parte. El 1 de diciembre Syabrubesi solo tenía un puente peatonal y la carretera a Timure seguía cortada.",
              ],
              [
                "Tíbet por carretera vía Rasuwagadhi",
                "Cerrada. El paso fronterizo quedó destruido.",
              ],
            ],
          },
        },
        {
          heading: "¿Está abierto el trekking de Langtang?",
          paragraphs: [
            "Sí, pero no desde el lugar habitual. El sendero de Lama Hotel a la aldea de Langtang y Kyanjin Gompa quedó fuera del paso de la inundación. Lo que se perdió fue el acceso: Syabrubesi, donde empiezan casi todos los itinerarios, y la carretera y los puentes de la zona.",
            `Un nuevo puente en Betrawati se abrió a los vehículos el 11 de octubre, y la carretera vuelve a llegar a Dhunche y Thulo Syabru. Después, la asociación de agencias de trekking de Nepal (TAAN) [declaró abiertos Langtang, Kyanjin y Gosaikunda](${SOURCES.taan}). Ahora se entra al valle desde Thulo Syabru. [Según informes del 1 de diciembre](${SOURCES.langtang}), el puente para vehículos de Syabrubesi seguía en construcción.`,
            "Nuestro [trekking del valle de Langtang](/destinations/langtang-valley) está planificado desde Syabrubesi, así que por ahora no aceptamos reservas. Si Langtang era tu ilusión, [escríbenos](/contact) y te diremos con sinceridad qué es posible en tus fechas.",
          ],
        },
        {
          heading: "Qué dicen los avisos oficiales",
          paragraphs: [
            `El [Departamento de Estado de EE. UU.](${SOURCES.us}) sitúa a Nepal en el nivel 2, «mayor precaución», y pide no viajar por ningún motivo a la zona de Rasuwagadhi, Timure y Syafrubesi. El [Ministerio de Exteriores británico](${SOURCES.uk}) describe daños generalizados en Rasuwa y señala que Gorkha, Nuwakot y Dhading también se vieron afectados.`,
            "Consulta los avisos de tu propio gobierno antes de reservar y de nuevo antes de volar. Muchos seguros no cubren zonas que tu gobierno desaconseja.",
          ],
        },
        {
          heading: "Cómo planificar un trekking en 2027",
          paragraphs: [
            "La mayoría de los viajes no cambia. Estas comprobaciones te evitarán problemas:",
          ],
          list: [
            "Mira dónde empieza tu itinerario. Si pone Syabrubesi, pide a tu agencia el plan actual.",
            "Reserva más tiempo para los trayectos por carretera. En otoño las obras seguían retrasando la ruta Katmandú–Pokhara.",
            "Deja un día libre al final del viaje, antes del vuelo internacional.",
            "Comprueba que tu seguro cubre tu altitud máxima y el rescate en helicóptero. Lo explicamos en la [guía de permisos, seguro y seguridad](/blog/permits-insurance-and-safety-basics-for-first-time-trekkers).",
            "Elige bien la temporada. Las inundaciones y los deslizamientos son más probables de junio a septiembre. Consulta la [mejor época para hacer trekking en Nepal](/blog/best-time-for-nepal-trekking).",
          ],
        },
        {
          heading: "Alternativas a Langtang",
          paragraphs: [
            "Si buscabas una ruta corta con grandes vistas, [Poon Hill](/packages/poon-hill) es el cambio más sencillo. Para una ruta más larga con un paso alto, mira el [semicircuito de Annapurna](/packages/annapurna-semi-circuit). Ninguna pasa cerca del valle inundado. Puedes comparar todas las rutas en nuestro [mapa](/destinations), donde la zona inundada aparece en naranja.",
          ],
        },
        {
          heading: "Cómo ayudar",
          paragraphs: [
            `El gobierno de Nepal recibe donaciones a través del [Fondo de Ayuda para Desastres del Primer Ministro](${SOURCES.fund}). Viajar también ayuda: un trekking da ingresos directos a guías, porteadores, conductores y alojamientos familiares. Por favor, no visites las aldeas dañadas por curiosidad mientras la gente reconstruye.`,
          ],
        },
        {
          heading: "Preguntas frecuentes",
          paragraphs: [],
          faqs: [
            [
              "¿Es seguro hacer trekking en Nepal tras la inundación de 2026?",
              "Las rutas principales fuera de Rasuwa no sufrieron la inundación de agosto y funcionan. Todo trekking en el Himalaya implica riesgos por el clima, la altitud y los deslizamientos, así que ve con un guía autorizado y revisa las condiciones justo antes de salir.",
            ],
            [
              "¿Afectó la inundación al Campo Base del Everest?",
              "No. La región del Everest está en otra cuenca, muy al este del valle inundado.",
            ],
            [
              "¿Se inundó Katmandú?",
              "La riada de agosto bajó por el valle del Trishuli, al noroeste de Katmandú. No pasó por la ciudad.",
            ],
            [
              "¿Puedo ir de Katmandú al Tíbet por carretera?",
              "No por Rasuwagadhi. El paso quedó destruido y no hemos encontrado fecha de reapertura.",
            ],
          ],
        },
        {
          heading: "Fuentes",
          paragraphs: [
            "Las condiciones cambian rápido. Consultamos estas páginas el 30 de diciembre de 2026; parte de su información es anterior.",
          ],
          list: [
            `[Inundaciones de agosto de 2026, Wikipedia](${SOURCES.wikipedia})`,
            `[Causa de la inundación, AntarcticGlaciers.org](${SOURCES.glaciers})`,
            `[Avisos sobre Nepal, Ministerio de Exteriores británico](${SOURCES.uk})`,
            `[Avisos sobre Nepal, Departamento de Estado de EE. UU.](${SOURCES.us})`,
            `[Estado de las rutas, Himalayan 360](${SOURCES.routes})`,
            `[Aviso de la asociación de trekking, Swotah Travel](${SOURCES.taan})`,
            `[Langtang en diciembre, Spade Himalaya](${SOURCES.langtang})`,
          ],
        },
      ],
    },
    zh: {
      title: "2026年尼泊尔洪灾：哪些徒步路线已开放",
      excerpt:
        "2026年8月26日的洪水重创了拉苏瓦县的一条河谷。珠峰、安娜普尔纳和木斯塘不在洪水路径上。朗塘已从新的起点重新开放，但经夏布鲁贝西的道路尚未完全恢复。",
      category: "旅行提醒",
      seoDescription:
        "2026年尼泊尔洪灾徒步最新情况：8月26日拉苏瓦发生了什么，哪些徒步路线已开放，朗塘、马纳斯鲁和西藏行程有哪些变化，以及2027年出行前需要确认的事项。",
      imageAlt: "监控画面：2026年8月26日洪水抵达吉隆口岸",
      sections: [
        {
          heading: "2026年8月26日发生了什么",
          paragraphs: [
            "8月26日上午8点37分，朗塘里壤峰北侧大量冰体和岩石崩落，形成泥石流洪水，沿博特科西河和特里苏里河奔涌约72公里，途经拉苏瓦加迪、蒂穆雷、夏布鲁贝西、贝特拉瓦蒂和特里苏里集镇。",
            `据12月3日公布的数字，尼泊尔境内有5366人遇难、1370人失踪，边境另一侧的西藏也有人员伤亡（[维基百科综述](${SOURCES.wikipedia})）。约7570栋房屋被毁。我们向拉苏瓦、努瓦科特及其他受灾地区的家庭致以深切慰问。`,
            `早期报道曾归因于地震或冰湖溃决。科学家目前认为，起因是[冰岩崩塌本身](${SOURCES.glaciers})，崩塌物还一度堵塞河道，随后被水冲开。`,
          ],
        },
        {
          heading: "洪灾后哪些徒步路线开放？",
          paragraphs: [
            "洪水只沿一个水系而下，大多数徒步地区属于其他流域，因此没有受到波及。以下是我们能查到的各路线最新情况。",
          ],
          table: {
            columns: ["路线", "状态"],
            rows: [
              [
                "[珠峰大本营](/destinations/everest-base-camp)与[戈焦](/destinations/everest-gokyo-cho-la)",
                "开放，未受洪水影响。",
              ],
              [
                "[安娜普尔纳大环线](/destinations/annapurna-circuit)与[布恩山](/destinations/poon-hill)",
                "开放，未受洪水影响。9月下旬的降雪和滑坡曾使环线部分路段短暂关闭。",
              ],
              [
                "[纳尔普山谷](/destinations/nar-phu-valley-jomsom)",
                "请先咨询。受9月风暴影响，10月7日仍列为关闭，之后我们未找到新的通告。",
              ],
              [
                "[上木斯塘](/destinations/upper-mustang)与[下多尔波](/destinations/lower-dolpo-trek)",
                "开放，不在洪水路径上。10月中旬，通往木斯塘的贝尼至宗松公路仍在修复，出行前请确认。",
              ],
              [
                "马纳斯鲁环线与[楚姆山谷](/destinations/sacred-valley-ruby-valley)",
                "10月11日另一场洪水造成的损坏修复后，自10月25日起开放。",
              ],
              ["朗塘山谷与戈赛昆达", "10月起重新开放，从敦切或图洛夏布鲁出发。"],
              [
                "塔芒文化遗产步道",
                "部分开放。12月1日夏布鲁贝西仅有步行桥，通往蒂穆雷的公路仍中断。",
              ],
              ["经拉苏瓦加迪陆路进藏", "关闭。边境口岸已被摧毁。"],
            ],
          },
        },
        {
          heading: "朗塘徒步开放了吗？",
          paragraphs: [
            "开放了，但不再从通常的起点出发。从喇嘛旅馆到朗塘村和江金贡巴的步道不在洪水路径上。被摧毁的是进山通道，也就是大多数行程的起点夏布鲁贝西，以及周边的公路和桥梁。",
            `10月11日，贝特拉瓦蒂的新桥通车，公路重新通往敦切和图洛夏布鲁。随后，尼泊尔徒步旅行社协会（TAAN）[宣布朗塘、江金和戈赛昆达开放](${SOURCES.taan})。现在的行程从图洛夏布鲁进入山谷。[12月1日的消息](${SOURCES.langtang})称，夏布鲁贝西的公路桥仍在修建。`,
            "我们的[朗塘山谷徒步](/destinations/langtang-valley)以夏布鲁贝西为起点，因此目前暂不接受预订。如果您一直期待朗塘，欢迎[联系我们](/contact)，我们会如实告知您的日期是否可行。",
          ],
        },
        {
          heading: "官方旅行建议",
          paragraphs: [
            `[美国国务院](${SOURCES.us})将尼泊尔列为第2级“提高警惕”，并要求不要以任何理由前往拉苏瓦加迪、蒂穆雷和夏布鲁贝西一带。[英国外交部](${SOURCES.uk})表示拉苏瓦损毁严重，廓尔喀、努瓦科特和达丁也受到影响。`,
            "预订前和出发前，请分别查看本国政府的最新建议。许多旅行保险不承保政府劝阻前往的地区。",
          ],
        },
        {
          heading: "计划2027年的徒步",
          paragraphs: ["大多数行程无需更改。出发前请确认以下几点："],
          list: [
            "查看行程起点。如果写的是夏布鲁贝西，请向旅行社确认最新安排。",
            "为公路交通多留时间。秋季时，加德满都至博卡拉的公路仍因修复而较慢。",
            "在国际航班前预留一天机动时间。",
            "确认保险涵盖您将到达的最高海拔和直升机救援。详见我们的[许可、保险与安全指南](/blog/permits-insurance-and-safety-basics-for-first-time-trekkers)。",
            "谨慎选择季节。6月至9月最容易发生洪水和滑坡。请参考[尼泊尔徒步最佳时间](/blog/best-time-for-nepal-trekking)。",
          ],
        },
        {
          heading: "朗塘的替代路线",
          paragraphs: [
            "如果想要行程短、景色好的路线，[布恩山](/packages/poon-hill)是最简单的替代。想走更长并翻越高海拔垭口，可以考虑[安娜普尔纳半环线](/packages/annapurna-semi-circuit)。两条路线都远离受灾河谷。您可以在[徒步地图](/destinations)上比较所有路线，受灾区域以橙色标出。",
          ],
        },
        {
          heading: "如何提供帮助",
          paragraphs: [
            `尼泊尔政府通过[总理灾害救助基金](${SOURCES.fund})接受捐款。前来旅行也是一种支持：徒步收入会直接惠及向导、背夫、司机和家庭旅馆。当地居民仍在重建，请不要出于好奇前往受灾村庄。`,
          ],
        },
        {
          heading: "常见问题",
          paragraphs: [],
          faqs: [
            [
              "2026年洪灾后去尼泊尔徒步安全吗？",
              "拉苏瓦以外的主要路线未受8月洪水冲击，正常运行。任何喜马拉雅徒步都存在天气、海拔和滑坡风险，请与持证向导同行，并在出发前确认最新路况。",
            ],
            [
              "珠峰大本营受到洪水影响了吗？",
              "没有。珠峰地区属于另一个水系，位于受灾河谷以东很远的地方。",
            ],
            [
              "加德满都被淹了吗？",
              "8月的洪水沿特里苏里河谷而下，位于加德满都西北方向，没有流经市区。",
            ],
            [
              "可以从加德满都陆路前往西藏吗？",
              "不能经拉苏瓦加迪前往。该口岸已被摧毁，我们没有查到重新开放的日期。",
            ],
          ],
        },
        {
          heading: "资料来源",
          paragraphs: [
            "情况变化很快。我们于2026年12月30日查阅了以下页面，其中部分信息的时间更早。",
          ],
          list: [
            `[2026年8月尼泊尔洪灾，维基百科](${SOURCES.wikipedia})`,
            `[洪水成因，AntarcticGlaciers.org](${SOURCES.glaciers})`,
            `[尼泊尔旅行建议，英国外交部](${SOURCES.uk})`,
            `[尼泊尔旅行警示，美国国务院](${SOURCES.us})`,
            `[路线状态，Himalayan 360](${SOURCES.routes})`,
            `[徒步协会通告，Swotah Travel](${SOURCES.taan})`,
            `[12月朗塘路况，Spade Himalaya](${SOURCES.langtang})`,
          ],
        },
      ],
    },
  },
};
