(() => {
  const entries = {
    "Opportunities": ["Oportunidades", "Oportunidades"],
    "Profiles": ["Perfiles", "Perfis"],
    "Design": ["Diseño", "Design"],
    "Operations": ["Operaciones", "Operações"],
    "Other": ["Otra", "Outra"],
    "Send": ["Enviar", "Enviar"],
    "Please fill in the required fields.": ["Completa los campos obligatorios.", "Preencha os campos obrigatórios."],
    "Please enter a valid link starting with https://": ["Escribe un enlace válido que empiece con https://", "Digite um link válido que comece com https://"],
    "Thank you! We received your message.": ["¡Gracias! Recibimos tu mensaje.", "Obrigado! Recebemos sua mensagem."],
    "Collaborator form": ["Formulario de colaboradores", "Formulário de colaboradores"],
    "The Work with us form on the product overview page collects your name, email, optional city and link, area of interest, availability, and message. It is stored in the same Cloudflare D1 database, used only to review your interest and reply, and is not sold or shared. To have it deleted, write to helloworld@workars.com.": ["El formulario Trabaja con nosotros de la página de Resumen del producto recopila tu nombre, correo, ciudad y enlace opcionales, área de interés, disponibilidad y mensaje. Se guarda en la misma base de datos D1 de Cloudflare, solo se usa para revisar tu interés y responderte, y no se vende ni se comparte. Para que lo borremos, escribe a helloworld@workars.com.", "O formulário Trabalhe conosco da página de visão geral do produto coleta seu nome, e-mail, cidade e link opcionais, área de interesse, disponibilidade e mensagem. Ele fica armazenado no mesmo banco de dados D1 da Cloudflare, é usado apenas para analisar seu interesse e responder, e não é vendido nem compartilhado. Para excluí-lo, escreva para helloworld@workars.com."],
    "A future service should provide clear privacy controls and a way to challenge inaccurate information, request correction, and raise a privacy concern. For now, write to helloworld@workars.com to be removed from the waitlist or to raise a privacy concern.": ["Un servicio futuro debería ofrecer controles de privacidad claros y una forma de impugnar información inexacta, pedir correcciones y plantear inquietudes de privacidad. Por ahora, escribe a helloworld@workars.com para salir de la lista de espera o plantear una inquietud de privacidad.", "Um serviço futuro deve oferecer controles de privacidade claros e uma forma de contestar informações incorretas, pedir correções e levantar preocupações de privacidade. Por enquanto, escreva para helloworld@workars.com para sair da lista de espera ou levantar uma preocupação de privacidade."],
    "Apart from the waitlist email and the background estimate described above, Workars.com is a static concept. It has no account system, analytics, or active collection of work evidence, review, identity, or employment data. Do not enter other personal or confidential information into the prototype.": ["Aparte del correo de la lista de espera y de la estimación del fondo descritos arriba, Workars.com es un concepto estático. No tiene sistema de cuentas, analítica ni recopilación activa de datos de trabajo, opiniones, identidad o empleo. No ingreses otra información personal o confidencial en el prototipo.", "Além do e-mail da lista de espera e da estimativa do fundo descritos acima, a Workars.com é um conceito estático. Não há sistema de contas, análises nem coleta ativa de dados de trabalho, avaliações, identidade ou emprego. Não insira outras informações pessoais ou confidenciais no protótipo."],
    "Location, time zone, and cookies": ["Ubicación, zona horaria y cookies", "Localização, fuso horário e cookies"],
    "The page background adapts to an estimate of the weather and air quality where you are. When you open the site, we ask your browser for your location. If you decline, it does not answer, or it fails, we estimate an approximate location from your browser's time zone, using a table of representative cities included in the page (no external service is used to locate you). The rounded coordinates (about 10 km) are then sent to Open-Meteo to get weather and air quality data, and Open-Meteo, like any web service, receives the technical connection data of your browser, including your IP address. Workars does not store your coordinates or keep a location history.": [
      "El fondo de la página se adapta a una estimación del clima y la calidad del aire donde estás. Al abrir el sitio, pedimos tu ubicación al navegador. Si la rechazas, no responde o falla, estimamos una ubicación aproximada a partir de la zona horaria de tu navegador, con una tabla de ciudades representativas incluida en la página (no se usa ningún servicio externo para ubicarte). Las coordenadas redondeadas (unos 10 km) se envían luego a Open-Meteo para obtener datos de clima y calidad del aire, y Open-Meteo, como cualquier servicio web, recibe los datos técnicos de conexión de tu navegador, incluida tu dirección IP. Workars no guarda tus coordenadas ni conserva un historial de ubicación.",
      "O fundo da página se adapta a uma estimativa do clima e da qualidade do ar onde você está. Ao abrir o site, pedimos sua localização ao navegador. Se você recusar, não responder ou falhar, estimamos uma localização aproximada pelo fuso horário do seu navegador, usando uma tabela de cidades representativas incluída na página (nenhum serviço externo é usado para localizá-lo). As coordenadas arredondadas (cerca de 10 km) são então enviadas ao Open-Meteo para obter dados de clima e qualidade do ar, e o Open-Meteo, como qualquer serviço web, recebe os dados técnicos de conexão do seu navegador, incluindo seu endereço IP. A Workars não armazena suas coordenadas nem mantém histórico de localização."
    ],
    "You can choose “Accept all” or “Only necessary”. With “Only necessary”, we keep only your language and this choice for the current session. With “Accept all”, we also save on your device your choice and the last estimated weather and air quality (not your location) for up to 30 minutes. You can change your choice at any time with “Cookie and location preferences” at the bottom of each page. If no estimate is possible, the background stays a neutral Workars color. This is a demonstration, not legal advice, and the third-party services have their own policies.": [
      "Puedes elegir “Aceptar todas” o “Solo necesarias”. Con “Solo necesarias”, conservamos únicamente tu idioma y esta elección durante la sesión actual. Con “Aceptar todas”, guardamos además en tu dispositivo tu elección y el último clima y calidad del aire estimados (no tu ubicación) hasta por 30 minutos. Puedes cambiar tu elección en cualquier momento con “Preferencias de cookies y ubicación” al final de cada página. Si no es posible estimar, el fondo queda en un color neutro de Workars. Es una demostración, no asesoría jurídica, y los servicios de terceros tienen sus propias políticas.",
      "Você pode escolher “Aceitar todos” ou “Somente necessários”. Com “Somente necessários”, mantemos apenas seu idioma e esta escolha durante a sessão atual. Com “Aceitar todos”, também salvamos no seu dispositivo sua escolha e o último clima e qualidade do ar estimados (não sua localização) por até 30 minutos. Você pode mudar sua escolha a qualquer momento em “Preferências de cookies e localização” no final de cada página. Se não for possível estimar, o fundo fica em uma cor neutra da Workars. Isto é uma demonstração, não aconselhamento jurídico, e os serviços de terceiros têm suas próprias políticas."
    ],
    "Concept prototype. No accounts, live opportunities, or verified profiles yet. The waitlist only collects an email address.": ["Prototipo conceptual. Aún no hay cuentas, oportunidades activas ni perfiles verificados. La lista de espera solo recopila un correo electrónico.", "Protótipo conceitual. Ainda não há contas, oportunidades ativas ou perfis verificados. A lista de espera coleta apenas um endereço de e-mail."],
    "Waitlist": ["Lista de espera", "Lista de espera"],
    "Be the first to know when Workars opens.": ["Entérate primero cuando Workars abra.", "Saiba primeiro quando a Workars abrir."],
    "Leave your email and tell us whether you are looking for work or hiring. We will only use it to tell you about Workars.": ["Déjanos tu correo y dinos si buscas trabajo o estás contratando. Solo lo usaremos para avisarte sobre Workars.", "Deixe seu e-mail e diga se procura trabalho ou está contratando. Vamos usá-lo apenas para avisar você sobre a Workars."],
    "Email": ["Correo electrónico", "E-mail"],
    "you@example.com": ["tu@ejemplo.com", "voce@exemplo.com"],
    "I am": ["Soy", "Eu sou"],
    "Employee or Worker": ["Empleado o Trabajador", "Funcionário ou Trabalhador"],
    "Employer or Client": ["Empleador o Cliente", "Empregador ou Cliente"],
    "Collaborator at Workars": ["Colaborador en Workars", "Colaborador na Workars"],
    "I agree to receive emails about Workars. (You can cancel it at any time).": ["Acepto recibir correos sobre Workars. (Puedes cancelarlo en cualquier momento).", "Aceito receber e-mails sobre a Workars. (Você pode cancelar a qualquer momento)."],
    "Join the waitlist": ["Unirme a la lista", "Entrar na lista"],
    "Sending…": ["Enviando…", "Enviando…"],
    "You're on the list. Thank you!": ["¡Ya estás en la lista. Gracias!", "Você está na lista. Obrigado!"],
    "Please enter a valid email address.": ["Escribe un correo válido.", "Digite um e-mail válido."],
    "Please check the consent box.": ["Marca la casilla de consentimiento.", "Marque a caixa de consentimento."],
    "Something went wrong. Please try again.": ["Algo salió mal. Inténtalo de nuevo.", "Algo deu errado. Tente novamente."],
    "Waitlist emails": ["Correos de la lista de espera", "E-mails da lista de espera"],
    "The waitlist on the home page collects only an email address, your role (employee or worker, employer or client, or collaborator at Workars), your language, and the date you joined. It is stored in a Cloudflare D1 database and used only to tell you about Workars. It is not sold or shared. To be removed, write to helloworld@workars.com.": ["La lista de espera de la página de inicio solo recopila un correo electrónico, tu perfil (empleado o trabajador, empleador o cliente, o colaborador en Workars), tu idioma y la fecha de registro. Se guarda en una base de datos D1 de Cloudflare y solo se usa para avisarte sobre Workars. No se vende ni se comparte. Para darte de baja, escribe a helloworld@workars.com.", "A lista de espera da página inicial coleta apenas um endereço de e-mail, seu perfil (funcionário ou trabalhador, empregador ou cliente, ou colaborador na Workars), seu idioma e a data de inscrição. Ela fica armazenada em um banco de dados D1 da Cloudflare e é usada apenas para avisar você sobre a Workars. Não é vendida nem compartilhada. Para ser removido(a), escreva para helloworld@workars.com."],
    "Language: English · Español · Português": ["Idioma: English · Español · Português", "Idioma: English · Español · Português"],
    "Concept": ["Concepto", "Conceito"],
    "Laurel must distinguish first-person experience, opinion, allegation, and independently corroborated evidence. Verifying a contributor or a subject account does not verify a report's truth. Under the requested model, only a subject using a verified account could post a response in Laurel; that restriction must not remove separate routes to request correction, report mistaken identity, appeal moderation, or address illegal or privacy-sensitive content. No numeric Laurel score or automatic consequence is proposed.": ["Laurel debe distinguir relatos en primera persona, opiniones, alegaciones y evidencias corroboradas de forma independiente. Verificar a quien contribuye o una cuenta de sujeto no verifica que un informe sea cierto. Según el modelo solicitado, solo un sujeto que use una cuenta verificada podría responder dentro de Laurel; esta restricción no debe eliminar vías separadas para solicitar correcciones, denunciar una identidad equivocada, apelar una decisión de moderación o abordar contenido ilegal o sensible para la privacidad. No se propone ninguna puntuación numérica de Laurel ni consecuencia automática.", "Laurel deve distinguir relatos em primeira pessoa, opiniões, alegações e evidências corroboradas de forma independente. Verificar quem contribui ou uma conta de sujeito não verifica se uma denúncia é verdadeira. Segundo o modelo solicitado, somente um sujeito com uma conta verificada poderia responder dentro do Laurel; essa restrição não deve eliminar canais separados para solicitar correções, denunciar identidade equivocada, recorrer de uma decisão de moderação ou tratar conteúdo ilegal ou sensível à privacidade. Não se propõe nenhuma pontuação numérica de Laurel nem consequência automática."],
    "A Laurel profile can present one work item per job or project. Each item can include evidence the worker is authorized to share, the worker's role, a date or period, and optional comments and client/employer feedback connected to that work. Those comments and reviews are displayed together as the Laurel wall of that profile. The sample profile and selector presets are fictional; uploads, comments, and reviews are not active features.": ["Un perfil de Laurel puede presentar un elemento de trabajo por empleo o proyecto. Cada elemento puede incluir evidencias que el trabajador está autorizado a compartir, su función, una fecha o periodo y comentarios opcionales y opiniones del cliente o empleador relacionadas con ese trabajo. Esos comentarios y reseñas aparecen juntos en el muro Laurel de ese perfil. El perfil de muestra y los presets del selector son ficticios; no hay cargas, comentarios ni reseñas activos.", "Um perfil do Laurel pode apresentar um item de trabalho para cada emprego ou projeto. Cada item pode incluir evidências que o trabalhador esteja autorizado a compartilhar, sua função, uma data ou período e comentários opcionais e avaliações de clientes ou empregadores relacionadas ao trabalho. Esses comentários e avaliações aparecem juntos no mural Laurel desse perfil. O perfil de exemplo e os perfis predefinidos do seletor são fictícios; não há envios, comentários ou avaliações ativos."],
    "Status": ["Estado", "Status"],
    "Workars Privacy Notice — planning draft": ["Aviso de privacidad de Workars — borrador de planificación", "Aviso de privacidade da Workars — rascunho de planejamento"],
    "Status: Internal product-planning draft. Not a statement about a live service, legal advice, or a final notice. Obtain qualified privacy and legal review for each intended jurisdiction before collecting personal information.": ["Estado: Borrador interno de planificación de producto. No es una declaración sobre un servicio activo, asesoría legal ni aviso definitivo. Antes de recopilar información personal, solicita revisión profesional de privacidad y legal para cada jurisdicción prevista.", "Status: Rascunho interno de planejamento de produto. Não é declaração sobre um serviço ativo, aconselhamento jurídico nem aviso definitivo. Antes de coletar informações pessoais, solicite análise profissional de privacidade e jurídica para cada jurisdição pretendida."],
    "Current prototype": ["Prototipo actual", "Protótipo atual"],
    "This repository is a static local concept. It has no account system, submission forms, analytics, backend, or active collection of work evidence, review, identity, or employment data. Do not enter real personal or confidential information into the prototype.": ["Este repositorio es un concepto estático local. No tiene sistema de cuentas, formularios de envío, analítica, backend ni recopilación activa de datos de trabajo, reseñas, identidad o empleo. No ingreses información personal real ni información confidencial en el prototipo.", "Este repositório é um conceito estático local. Não tem sistema de contas, formulários de envio, análise de dados, backend nem coleta ativa de dados de trabalho, avaliações, identidade ou emprego. Não insira informações pessoais reais nem informações confidenciais no protótipo."],
    "Future design principles": ["Principios de diseño futuro", "Princípios de projeto futuro"],
    "If a service is developed, it should explain in plain language what information is collected, for which specific purpose, who can see it, how long it is retained, and how people can access, correct, export, or request deletion where applicable. Collect only what is needed and define retention periods before launch.": ["Si se desarrolla un servicio, debería explicar en lenguaje sencillo qué información se recopila, con qué propósito específico, quién puede verla, cuánto tiempo se conserva y cómo las personas pueden acceder a ella, corregirla, exportarla o solicitar su eliminación cuando corresponda. Recopila únicamente lo necesario y define los plazos de conservación antes del lanzamiento.", "Se um serviço for desenvolvido, deve explicar em linguagem simples quais informações são coletadas, para qual finalidade específica, quem pode vê-las, por quanto tempo são retidas e como as pessoas podem acessá-las, corrigi-las, exportá-las ou solicitar sua exclusão quando aplicável. Colete apenas o necessário e defina os prazos de retenção antes do lançamento."],
    "Work evidence and feedback should be shared only with appropriate permission. Avoid publishing identity documents, precise home addresses, sensitive personal information, confidential client material, or third-party data without a valid basis and safeguards. Do not reuse Aura Trust or profile information for unrelated decisions.": ["Las evidencias de trabajo y los comentarios solo deberían compartirse con el permiso correspondiente. Evita publicar documentos de identidad, direcciones exactas del domicilio, información personal sensible, material confidencial de clientes o datos de terceros sin una base válida y las protecciones necesarias. No reutilices información de Aura Trust o del perfil para decisiones no relacionadas.", "Evidências de trabalho e comentários só devem ser compartilhados com a permissão adequada. Evite publicar documentos de identidade, endereços residenciais exatos, informações pessoais sensíveis, material confidencial de clientes ou dados de terceiros sem uma base válida e as proteções necessárias. Não reutilize informações do Aura Trust ou do perfil para decisões sem relação com sua finalidade."],
    "Laurel and pseudonymous participation": ["Laurel y participación con seudónimo", "Laurel e participação sob pseudônimo"],
    "Laurel is only a static concept here; it does not accept reports, verify contributors, create public mini-profiles, or provide anonymity. A future design might allow a contributor who has completed a clearly scoped identity check to use a pseudonym publicly, but verification could not promise absolute anonymity: the service would still need to minimize and protect any retained data, state retention and access rules, and explain lawful disclosure and safety exceptions after qualified review. Do not treat identity verification as proof that a report is true. Define notice, correction, appeal, and removal processes for mistaken identity, privacy, safety, and legal concerns before collecting or publishing any report.": ["Aquí Laurel es solo un concepto estático: no acepta informes, verifica a quienes participan, crea miniperfiles públicos ni ofrece anonimato. Un diseño futuro podría permitir que una persona que haya completado una verificación de identidad de alcance claro use un seudónimo en público, pero la verificación no podría prometer anonimato absoluto. El servicio tendría que minimizar y proteger los datos conservados, definir las reglas de acceso y conservación y explicar las excepciones legales y de seguridad, previa revisión profesional. No trates la verificación de identidad como prueba de que un informe es cierto. Antes de recopilar o publicar informes, define procesos de aviso, corrección, apelación y retirada para casos de identidad equivocada y problemas de privacidad, seguridad o legalidad.", "Aqui, Laurel é apenas um conceito estático: não aceita denúncias, verifica participantes, cria miniperfis públicos nem oferece anonimato. Um projeto futuro poderia permitir que alguém que tenha concluído uma verificação de identidade de escopo claro use um pseudônimo publicamente, mas a verificação não poderia prometer anonimato absoluto. O serviço ainda precisaria minimizar e proteger os dados retidos, definir regras de acesso e retenção e explicar exceções legais e de segurança após análise profissional. Não trate a verificação de identidade como prova de que uma denúncia seja verdadeira. Antes de coletar ou publicar qualquer denúncia, defina processos de aviso, correção, recurso e remoção para identidade equivocada e questões legais, de privacidade ou segurança."],
    "Aura Trust and reputation": ["Aura Trust y reputación", "Aura Trust e reputação"],
    "Any future trust signal should identify its source, purpose, scope, date or recency, confidence where meaningful, and limits. Verification is not an endorsement or guarantee. Paid promotion must be distinguishable from earned reputation. Do not infer sensitive traits or make consequential automated decisions from work evidence or reviews.": ["Toda señal de confianza futura debería identificar su fuente, propósito, alcance, fecha o vigencia, nivel de confianza cuando sea pertinente y límites. La verificación no es un respaldo ni una garantía. La promoción pagada debe distinguirse de la reputación ganada. No infieras atributos sensibles ni tomes decisiones automatizadas importantes a partir de evidencias de trabajo o reseñas.", "Qualquer sinal de confiança futuro deve identificar sua fonte, finalidade, escopo, data ou atualidade, nível de confiança quando pertinente e limites. Verificação não é endosso nem garantia. Promoção paga deve ser distinguível de reputação conquistada. Não infira características sensíveis nem tome decisões automatizadas importantes com base em evidências de trabalho ou avaliações."],
    "Choices, corrections, and contact": ["Opciones, correcciones y contacto", "Escolhas, correções e contato"],
    "A future service should provide clear privacy controls and a way to challenge inaccurate information, request correction, and raise a privacy concern. No contact channel or data-rights process is currently operating through this prototype.": ["Un servicio futuro debería ofrecer controles claros de privacidad y una manera de impugnar información inexacta, solicitar correcciones y plantear una inquietud de privacidad. Actualmente este prototipo no opera ningún canal de contacto ni proceso para ejercer derechos sobre los datos.", "Um serviço futuro deve oferecer controles claros de privacidade e uma forma de contestar informações imprecisas, solicitar correções e relatar uma preocupação de privacidade. Atualmente este protótipo não opera nenhum canal de contato nem processo para exercer direitos sobre dados."],
    "Workars Terms — planning draft": ["Términos de Workars — borrador de planificación", "Termos da Workars — rascunho de planejamento"],
    "Status: Internal product-planning draft. Not legal advice, a binding agreement, or evidence that Workars is operating. Requires qualified legal review and jurisdiction-specific adaptation before use.": ["Estado: Borrador interno de planificación de producto. No es asesoría legal, acuerdo vinculante ni evidencia de que Workars esté operando. Requiere revisión jurídica profesional y adaptación a cada jurisdicción antes de usarse.", "Status: Rascunho interno de planejamento de produto. Não é aconselhamento jurídico, acordo vinculante nem evidência de que a Workars esteja operando. Exige análise jurídica profissional e adaptação a cada jurisdição antes do uso."],
    "Prototype status": ["Estado del prototipo", "Status do protótipo"],
    "Workars.com is represented here by static concept pages only. There are no active accounts, listings, hiring or payment services, work uploads, reviews, verification, or dispute operations. Examples are fictional and are not offers, endorsements, or guarantees.": ["Workars.com aparece aquí únicamente en páginas conceptuales estáticas. No hay cuentas activas, ofertas, servicios de contratación o pagos, cargas de trabajo, reseñas, verificaciones ni operaciones de resolución de disputas. Los ejemplos son ficticios y no representan ofertas, respaldos ni garantías.", "A Workars.com aparece aqui somente em páginas conceituais estáticas. Não há contas ativas, vagas, serviços de contratação ou pagamento, envio de trabalhos, avaliações, verificações nem operações de resolução de disputas. Os exemplos são fictícios e não representam ofertas, endossos ou garantias."],
    "Possible future scope": ["Posible alcance futuro", "Possível escopo futuro"],
    "Any future terms should define the service, eligibility, user responsibilities, permitted content, intellectual-property permissions, moderation and appeal processes, fees if any, account closure, liability, and governing law. Those matters have not been finalized by this prototype.": ["Todo término futuro debería definir el servicio, los requisitos de elegibilidad, las responsabilidades de los usuarios, el contenido permitido, los permisos de propiedad intelectual, los procesos de moderación y apelación, las tarifas si las hubiera, el cierre de cuentas y la ley aplicable. Este prototipo no ha finalizado esos asuntos.", "Quaisquer termos futuros devem definir o serviço, os requisitos de elegibilidade, as responsabilidades dos usuários, o conteúdo permitido, as permissões de propriedade intelectual, os processos de moderação e recurso, eventuais tarifas, o encerramento de contas e a lei aplicável. Este protótipo não finalizou esses assuntos."],
    "People should share only work they own or are authorized to display, and should not misrepresent their role, credentials, clients, outcomes, or endorsements. No person should rely on a profile, review, verification mark, or Aura Trust signal as a guarantee of identity, safety, competence, employment, or results.": ["Las personas deberían compartir únicamente trabajos de su propiedad o que estén autorizadas a mostrar, y no tergiversar su función, credenciales, clientes, resultados ni respaldos. Nadie debería depender de un perfil, una reseña, una marca de verificación o una señal de Aura Trust como garantía de identidad, seguridad, competencia, empleo o resultados.", "As pessoas devem compartilhar apenas trabalhos que lhes pertençam ou que estejam autorizadas a exibir, sem deturpar sua função, credenciais, clientes, resultados ou endossos. Ninguém deve confiar em um perfil, avaliação, selo de verificação ou sinal do Aura Trust como garantia de identidade, segurança, competência, emprego ou resultados."],
    "Any future Laurel terms must distinguish opinion, personal experience, allegations, and independently corroborated facts. A contributor's identity check would not prove the truth of a report or the identity of an unclaimed subject. Public pseudonyms after verification would not mean guaranteed anonymity. Content could be corrected, restricted, or removed under a defined process for errors, privacy, safety, legal obligations, and appeals; no permanent-public-record promise is made. These rules are planning notes, not legal advice or launch-ready terms.": ["Los términos futuros de Laurel deberían distinguir opiniones, experiencias personales, alegaciones y hechos corroborados de forma independiente. La verificación de identidad de quien contribuye no demostraría la veracidad del informe ni la identidad de un sujeto sin reclamar. Los seudónimos públicos después de una verificación no significarían anonimato garantizado. El contenido podría corregirse, restringirse o retirarse mediante un proceso definido para errores, privacidad, seguridad, obligaciones legales y apelaciones; no se promete un registro público permanente. Estas son notas de planificación, no asesoría legal ni términos listos para el lanzamiento.", "Quaisquer termos futuros do Laurel devem distinguir opiniões, experiências pessoais, alegações e fatos corroborados de forma independente. A verificação de identidade de quem contribui não provaria a veracidade da denúncia nem a identidade de um sujeito não reivindicado. Pseudônimos públicos após a verificação não significariam anonimato garantido. O conteúdo poderia ser corrigido, restringido ou removido por um processo definido para erros, privacidade, segurança, obrigações legais e recursos; não há promessa de registro público permanente. Estas são notas de planejamento, não aconselhamento jurídico nem termos prontos para lançamento."],
    "No current relationship or service": ["Sin relación ni servicio actual", "Nenhuma relação ou serviço atual"],
    "These pages do not create an employment, agency, partnership, or client relationship. The prototype does not provide legal, financial, employment, or safety advice. No payments, contracts, or applications can be made through it.": ["Estas páginas no crean una relación de empleo, agencia, sociedad ni cliente. El prototipo no ofrece asesoría legal, financiera, laboral ni de seguridad. No se pueden realizar pagos, contratos ni postulaciones a través de él.", "Estas páginas não criam relação de emprego, agência, sociedade ou cliente. O protótipo não fornece aconselhamento jurídico, financeiro, de emprego ou segurança. Não é possível realizar pagamentos, contratos ou candidaturas por meio dele."],
    "Planning draft": ["Borrador de planificación", "Rascunho de planejamento"],
    "See the proposed structure →": ["Ver la estructura propuesta →", "Ver a estrutura proposta →"],
    "Language": ["Idioma", "Idioma"],
    "English": ["English", "English"],
    "Español": ["Español", "Español"],
    "Português": ["Português", "Português"],
    "Main navigation": ["Navegación principal", "Navegação principal"],
    "Sample profile": ["Perfil de ejemplo", "Perfil de exemplo"],
    "Explore work": ["Explorar trabajo", "Explorar trabalho"],
    "Home": ["Inicio", "Início"],
    "Sample Laurel wall": ["Muro Laurel de ejemplo", "Mural Laurel de exemplo"],
    "About Profiles": ["Acerca de Perfiles", "Sobre Perfis"],
    "Privacy": ["Privacidad", "Privacidade"],
    "Terms": ["Términos", "Termos"],
    "Laurel safeguards": ["Protecciones de Laurel", "Proteções do Laurel"],
    "Sample profile wall": ["Muro de perfil de ejemplo", "Mural de perfil de exemplo"],
    "Explore opportunities": ["Explorar oportunidades", "Explorar oportunidades"],
    "Explore profiles": ["Explorar perfiles", "Explorar perfis"],
    "Explore Opportunities →": ["Explorar Oportunidades →", "Explorar Oportunidades →"],
    "Explore Profiles →": ["Explorar Perfiles →", "Explorar Perfis →"],
    "Explore Laurel →": ["Explorar Laurel →", "Explorar Laurel →"],
    "Explore Aura Trust →": ["Explorar Aura Trust →", "Explorar Aura Trust →"],
    "See sample Workars profile →": ["Ver el perfil de ejemplo de Workars →", "Ver o perfil de exemplo da Workars →"],
    "See the sample Workars profile and Laurel wall": ["Ver el perfil de ejemplo de Workars y su muro Laurel", "Ver o perfil de exemplo da Workars e seu mural Laurel"],
    "Browse Opportunities": ["Ver Oportunidades", "Ver Oportunidades"],
    "Read the Laurel reputation and safeguards draft →": ["Leer el borrador sobre reputación y protecciones de Laurel →", "Ler o rascunho sobre reputação e proteções do Laurel →"],
    "Concept prototype only. No accounts, live opportunities, verified profiles, or submissions are available. Do not enter personal information.": [
      "Prototipo conceptual únicamente. No hay cuentas, oportunidades activas, perfiles verificados ni envíos disponibles. No ingreses información personal.",
      "Protótipo conceitual apenas. Não há contas, oportunidades ativas, perfis verificados ou envios disponíveis. Não insira informações pessoais."
    ],
    "Concept only: no opportunities, worker accounts, applications, or submissions are active. Do not enter personal information.": [
      "Solo es un concepto: no hay oportunidades, cuentas de trabajadores, postulaciones ni envíos activos. No ingreses información personal.",
      "É apenas um conceito: não há oportunidades, contas de trabalhadores, candidaturas ou envios ativos. Não insira informações pessoais."
    ],
    "Concept documentation only. Aura Trust, ATP, and the Veritas Core connection are not active product features.": [
      "Solo es documentación conceptual. Aura Trust, ATP y la conexión con Veritas Core no son funciones activas del producto.",
      "Apenas documentação conceitual. Aura Trust, ATP e a conexão com Veritas Core não são recursos ativos do produto."
    ],
    "Static concept only. No work uploads, comments, client reviews, or worker accounts are active. Every example is fictional.": [
      "Solo es un concepto estático. No están activos la carga de trabajo, los comentarios, las reseñas de clientes ni las cuentas de trabajadores. Todos los ejemplos son ficticios.",
      "Apenas um conceito estático. Não estão ativos o envio de trabalhos, comentários, avaliações de clientes ou contas de trabalhadores. Todos os exemplos são fictícios."
    ],
    "Concept prototype only. No Laurel accounts, reports, identity checks, responses, public records, or protected anonymity are active. Every example below is fictional; do not enter personal information.": [
      "Prototipo conceptual únicamente. No hay cuentas de Laurel, informes, verificaciones de identidad, respuestas, registros públicos ni anonimato protegido activos. Todos los ejemplos son ficticios; no ingreses información personal.",
      "Protótipo conceitual apenas. Não há contas do Laurel, denúncias, verificações de identidade, respostas, registros públicos ou anonimato protegido ativos. Todos os exemplos abaixo são fictícios; não insira informações pessoais."
    ],
    "This profile is a fictional example. No account, evidence, comment, or verification here is real.": [
      "Este perfil es un ejemplo ficticio. Ninguna cuenta, evidencia, comentario o verificación aquí es real.",
      "Este perfil é um exemplo fictício. Nenhuma conta, evidência, comentário ou verificação aqui é real."
    ],
    "Fictional examples only. No opportunities, employers, applications, or budgets are real. Buttons and forms are intentionally omitted; do not submit personal information.": [
      "Solo hay ejemplos ficticios. Ninguna oportunidad, empresa, postulación ni presupuesto es real. Se omitieron intencionalmente los botones y formularios; no envíes información personal.",
      "Apenas exemplos fictícios. Nenhuma oportunidade, empregador, candidatura ou orçamento é real. Botões e formulários foram intencionalmente omitidos; não envie informações pessoais."
    ],
    "A network with clear boundaries": ["Una red con límites claros", "Uma rede com limites claros"],
    "Find work that fits you.": ["Encuentra trabajo que encaja contigo.", "Encontre trabalho que combina com você."],
    "See the context.": ["Conoce el contexto.", "Entenda o contexto."],
    "Explore opportunities, review a person or place's profile, check their reputation and make a decision.": [
      "Explora oportunidades, revisa el perfil de una persona o lugar, verifica su reputación y toma una decisión.",
      "Explore oportunidades, revise o perfil de uma pessoa ou lugar, verifique sua reputação e tome uma decisão."
    ],
    "The Workars idea": ["La idea de Workars", "A ideia da Workars"],
    "Trustworthy opportunities with context.": ["Oportunidades de confianza con contexto.", "Oportunidades de confiança com contexto."],
    "Other people's comments and reviews help us make an informed decision; however, they are no guarantee.": [
      "Los comentarios y reseñas de otros nos ayudan a tomar una decisión informada; sin embargo no son garantía.",
      "Os comentários e avaliações de outras pessoas nos ajudam a tomar uma decisão informada; no entanto, não são garantia."
    ],
    "Planning your future is like time travel. Today is tomorrow's yesterday. So do not leave for tomorrow what you can do for yourself today. Act today and tomorrow we celebrate.": [
      "Planear tu futuro es como viajar en el tiempo. Hoy es el mañana del ayer. Así que no dejes para mañana lo que puedes hacer por ti hoy. Actúa hoy y mañana celebramos.",
      "Planejar seu futuro é como viajar no tempo. Hoje é o amanhã de ontem. Então não deixe para amanhã o que você pode fazer por você hoje. Aja hoje e amanhã celebramos."
    ],
    "Opportunities and Profiles": ["Oportunidades y Perfiles", "Oportunidades e Perfis"],
    "For people looking for work": ["Para quienes buscan trabajo", "Para quem busca trabalho"],
    "Find work and create a profile": ["Buscar trabajo y crear un perfil", "Buscar trabalho e criar um perfil"],
    "Explore Opportunities and see an example profile. (Creating a profile is not yet available.)": [
      "Explora Oportunidades y consulta un perfil de ejemplo. (Crear un perfil aún no está disponible.)",
      "Explore Oportunidades e veja um perfil de exemplo. (A criação de perfis ainda não está disponível.)"
    ],
    "Explore Opportunities": ["Explorar Oportunidades", "Explorar Oportunidades"],
    "See example profile": ["Ver perfil de ejemplo", "Ver perfil de exemplo"],
    "For employers": ["Para empleadores", "Para empregadores"],
    "See how Profiles could help employers explore people's work. (The examples are fictional and hiring is not available from here.)": [
      "Descubre cómo Perfiles podría ayudar a empleadores a explorar el trabajo de las personas. (Los ejemplos son ficticios y no se puede contratar desde aquí.)",
      "Veja como Perfis poderia ajudar empregadores a explorar o trabalho das pessoas. (Os exemplos são fictícios e não é possível contratar por aqui.)"
    ],
    "Explore Profiles": ["Explorar Perfiles", "Explorar Perfis"],
    "Work with us": ["Trabaja con nosotros", "Trabalhe conosco"],
    "One work network. Two ways to explore.": ["Una red de trabajo. Dos formas de explorar.", "Uma rede de trabalho. Duas formas de explorar."],
    "Opportunities help people discover work. Profiles show evidence and feedback by completed work, for workers in every field. This static prototype has no live listings or user activity.": [
      "Oportunidades ayuda a descubrir trabajo. Perfiles muestra evidencias y comentarios sobre trabajos realizados, para trabajadores de cualquier sector. Este prototipo estático no tiene ofertas activas ni actividad de usuarios.",
      "Oportunidades ajuda a descobrir trabalho. Perfis mostra evidências e comentários sobre trabalhos concluídos, para trabalhadores de qualquer área. Este protótipo estático não tem vagas ativas nem atividade de usuários."
    ],
    "Find work across fields": ["Encuentra trabajo en distintos sectores", "Encontre trabalho em diferentes áreas"],
    "Browse broad industry paths with category-specific context, requirements, and safeguards.": [
      "Explora distintas áreas con información, requisitos y protecciones específicas para cada categoría.",
      "Explore diferentes áreas com informações, requisitos e proteções específicas para cada categoria."
    ],
    "Show what you’ve done": ["Muestra lo que has hecho", "Mostre o que você já fez"],
    "Build a profile wall of work evidence, with comments and reviews attached to each project.": [
      "Crea un muro de perfil con evidencias de trabajo, comentarios y reseñas vinculados a cada proyecto.",
      "Monte um mural de perfil com evidências de trabalho, comentários e avaliações vinculados a cada projeto."
    ],
    "Community reputation · Laurel": ["Reputación de la comunidad · Laurel", "Reputação da comunidade · Laurel"],
    "Share a work experience with context.": ["Comparte una experiencia laboral con contexto.", "Compartilhe uma experiência de trabalho com contexto."],
    "Laurel is the proposed profiles section of Workars: the bust of a person or a company, with its wall of comments and reviews — every one a Triumphal Crown — its portfolios of work, and the Aura Trust reputation system. Laurel profiles can be discovered through Opportunities.": [
      "Laurel es la sección de perfiles propuesta de Workars: el busto de una persona o de una empresa, con su muro de comentarios y reseñas — cada uno una Corona Triunfal — sus portafolios de trabajo y el sistema de reputación Aura Trust. Los perfiles de Laurel se pueden encontrar en Oportunidades.",
      "Laurel é a seção de perfis proposta da Workars: o busto de uma pessoa ou de uma empresa, com seu mural de comentários e avaliações — cada um uma Coroa Triunfal — seus portfólios de trabalho e o sistema de reputação Aura Trust. Os perfis do Laurel podem ser encontrados em Oportunidades."
    ],
    "(Reports are not proof by themselves and do not produce a verified reputation score.)": ["(Los informes, por sí solos, no son pruebas ni generan una puntuación de reputación verificada.)", "(Denúncias, por si só, não são provas nem geram uma pontuação de reputação verificada.)"],
    "(The prototype has no accounts, identity checks, posts, or protected anonymity. Every example is fictional.)": [
      "(El prototipo no tiene cuentas, verificaciones de identidad, publicaciones ni anonimato protegido. Todos los ejemplos son ficticios.)",
      "(O protótipo não tem contas, verificações de identidade, publicações ou anonimato protegido. Todos os exemplos são fictícios.)"
    ],
    "Planned structure": ["Estructura propuesta", "Estrutura proposta"],
    "Workars is envisioned as a child company beneath an unnamed parent.": [
      "Workars se concibe como una empresa hija de una matriz aún sin nombre.",
      "A Workars é concebida como uma empresa subsidiária de uma matriz ainda sem nome."
    ],
    "This is a product and business concept, not evidence of incorporation, ownership, or a legal relationship.": [
      "Es un concepto de producto y negocio, no una prueba de constitución, propiedad ni relación jurídica.",
      "Este é um conceito de produto e negócio, não uma comprovação de constituição, propriedade ou vínculo jurídico."
    ],
    "Discover work across fields.": ["Descubre oportunidades laborales en distintos sectores.", "Descubra oportunidades de trabalho em diferentes áreas."],
    "Industry is one way to find relevant opportunities. Discovering a worker through Opportunities leads to the same Laurel profile. Each category still needs clear expectations and safeguards appropriate to its work and location.": [
      "El sector es una forma de encontrar oportunidades relevantes. Descubrir a un trabajador en Oportunidades lleva al mismo perfil de Laurel. Cada categoría necesita expectativas claras y protecciones adecuadas al trabajo y al lugar.",
      "A área é uma forma de encontrar oportunidades relevantes. Descobrir um trabalhador em Oportunidades leva ao mesmo perfil do Laurel. Cada categoria precisa de expectativas claras e proteções adequadas ao trabalho e ao local."
    ],
    "01 · Digital & technology": ["01 · Tecnología y entorno digital", "01 · Tecnologia e ambiente digital"],
    "Technology": ["Tecnología", "Tecnologia"],
    "Software, IT support, data, design, digital media, and product work.": ["Software, soporte de TI, datos, diseño, medios digitales y desarrollo de productos.", "Software, suporte de TI, dados, design, mídia digital e desenvolvimento de produtos."],
    "02 · Business services": ["02 · Servicios empresariales", "02 · Serviços empresariais"],
    "Professional services": ["Servicios profesionales", "Serviços profissionais"],
    "Operations, administration, marketing, bookkeeping, and consulting.": ["Operaciones, administración, marketing, contabilidad y consultoría.", "Operações, administração, marketing, contabilidade e consultoria."],
    "03 · Hands-on work": ["03 · Trabajo práctico", "03 · Trabalho prático"],
    "Skilled trades": ["Oficios especializados", "Ofícios especializados"],
    "Repair, construction support, installation, maintenance, and making.": ["Reparación, apoyo en construcción, instalación, mantenimiento y fabricación.", "Reparos, apoio à construção, instalação, manutenção e fabricação."],
    "04 · Place-based work": ["04 · Servicios locales", "04 · Serviços locais"],
    "Local services": ["Servicios locales", "Serviços locais"],
    "Hospitality, events, logistics, home services, and neighborhood work.": ["Hospitalidad, eventos, logística, servicios para el hogar y trabajo comunitario.", "Hospitalidade, eventos, logística, serviços domésticos e trabalho comunitário."],
    "05 · Learning & community": ["05 · Aprendizaje y comunidad", "05 · Aprendizagem e comunidade"],
    "Education & community": ["Educación y comunidad", "Educação e comunidade"],
    "Tutoring, language support, mentoring, nonprofit, and community projects.": ["Tutorías, apoyo lingüístico, mentoría y proyectos comunitarios y sin fines de lucro.", "Aulas particulares, apoio linguístico, mentoria e projetos comunitários e sem fins lucrativos."],
    "06 · Arts & creative work": ["06 · Arte y trabajo creativo", "06 · Arte e trabalho criativo"],
    "Creative practice": ["Práctica creativa", "Prática criativa"],
    "Visual arts, photography, video, music, craft, writing, and creative services.": ["Artes visuales, fotografía, video, música, artesanía, escritura y servicios creativos.", "Artes visuais, fotografia, vídeo, música, artesanato, escrita e serviços criativos."],
    "Separate review required": ["Requiere revisión específica", "Requer análise específica"],
    "Higher-risk or regulated work": ["Trabajo de mayor riesgo o regulado", "Trabalho de maior risco ou regulamentado"],
    "Health, care, financial, licensed, child-facing, and other sensitive work needs jurisdiction-specific review and stronger operational safeguards before any pilot.": [
      "Antes de cualquier prueba piloto, los trabajos de salud, cuidados, finanzas, actividades reguladas, atención a menores y otros ámbitos sensibles necesitan revisión según la jurisdicción y mayores protecciones operativas.",
      "Antes de qualquer projeto-piloto, trabalhos de saúde, cuidados, finanças, atividades regulamentadas, atendimento a crianças e outras áreas sensíveis precisam de análise conforme a jurisdição e de proteções operacionais mais robustas."
    ],
    "Aura · proposed Workars tool": ["Aura · herramienta propuesta de Workars", "Aura · ferramenta proposta da Workars"],
    "A proposed way to present contextual evidence about work and experiences without treating one number as a verdict on a person.": [
      "Una propuesta para presentar evidencias contextualizadas sobre el trabajo y las experiencias, sin tratar un número como veredicto sobre una persona.",
      "Uma proposta para apresentar evidências contextualizadas sobre trabalho e experiências, sem tratar um número como veredito sobre uma pessoa."
    ],
    "Evidence with context": ["Evidencia con contexto", "Evidências com contexto"],
    "Show what a signal can and cannot tell you": ["Distingue lo que una señal puede y no puede decirte", "Entenda o que um sinal pode ou não dizer"],
    "A future signal should state its source, purpose, scope, date, limits, and correction path. Reviews should relate to a real completed work interaction. Verification, earned reputation, and paid promotion stay distinct.": [
      "Toda señal futura debería indicar su fuente, propósito, alcance, fecha, límites y vía de corrección. Las reseñas deberían referirse a una interacción laboral real ya concluida. La verificación, la reputación ganada y la promoción pagada deben mantenerse separadas.",
      "Todo sinal futuro deve indicar sua fonte, finalidade, escopo, data, limites e forma de correção. As avaliações devem se referir a uma interação de trabalho real e concluída. Verificação, reputação conquistada e promoção paga devem permanecer distintas."
    ],
    "Aura Trust Points · ATP": ["Aura Trust Points · ATP", "Aura Trust Points · ATP"],
    "ATP are not defined or calculated here": ["Aquí no se definen ni calculan ATP", "Os ATP não são definidos nem calculados aqui"],
    "ATP is a proposed points concept for summarizing checkable evidence tied to work and experience. No criteria, formula, weights, point values, or validated score are approved or implemented. The profile example has no score; the earlier experimental reputation formulas are explicitly unapproved.": [
      "ATP es una propuesta de puntos para resumir evidencias verificables relacionadas con el trabajo y la experiencia. No se han aprobado ni implementado criterios, fórmulas, ponderaciones, valores de puntos ni puntuaciones validadas. El perfil de ejemplo no tiene puntuación; las fórmulas experimentales anteriores de reputación no están aprobadas.",
      "ATP é uma proposta de pontos para resumir evidências verificáveis relacionadas ao trabalho e à experiência. Não foram aprovados nem implementados critérios, fórmulas, pesos, valores de pontos ou pontuações validadas. O perfil de exemplo não tem pontuação; as fórmulas experimentais anteriores de reputação não estão aprovadas."
    ],
    "Separate evidence domains": ["Ámbitos de evidencia separados", "Áreas de evidência distintas"],
    "Veritas Core concerns content. Aura concerns work context.": ["Veritas Core trata del contenido. Aura trata del contexto laboral.", "Veritas Core trata de conteúdo. Aura trata do contexto de trabalho."],
    "The existing local backend can store a content claim, source reference, human finding, notes, and limitations. It does not automatically research sources, verify a claim, or produce a certificate. No connection sends Veritas reports into an Aura profile or score.": [
      "El backend local existente puede guardar una afirmación sobre contenido, una referencia a la fuente, una conclusión humana, notas y limitaciones. No investiga fuentes automáticamente, no verifica afirmaciones ni emite certificados. Ninguna conexión envía informes de Veritas a un perfil o puntuación de Aura.",
      "O backend local existente pode armazenar uma alegação sobre conteúdo, referência à fonte, conclusão humana, anotações e limitações. Ele não pesquisa fontes automaticamente, não verifica alegações nem emite certificados. Nenhuma conexão envia relatórios do Veritas para um perfil ou pontuação do Aura."
    ],
    "A future, permissioned project link could reference a scoped Veritas report as evidence about that project—not as an automatic judgment or reputation score for a worker. Any exchange needs explicit purpose, authorization, source attribution, limits, and a way to challenge an incorrect link.": [
      "En el futuro, un vínculo autorizado a un proyecto podría citar un informe delimitado de Veritas como evidencia sobre ese proyecto, no como juicio o puntuación automática sobre un trabajador. Todo intercambio requiere un propósito explícito, autorización, atribución de la fuente, límites y una vía para impugnar un vínculo incorrecto.",
      "No futuro, um vínculo autorizado a um projeto poderia citar um relatório delimitado do Veritas como evidência sobre aquele projeto, não como julgamento ou pontuação automática de um trabalhador. Qualquer compartilhamento exige finalidade explícita, autorização, atribuição da fonte, limites e uma forma de contestar um vínculo incorreto."
    ],
    "No composite reputation score is approved. People would need to see the evidence, respond, request corrections, and appeal consequential decisions. This static prototype has none of those operating workflows.": [
      "No se ha aprobado una puntuación compuesta de reputación. Las personas deberían poder consultar las evidencias, responder, solicitar correcciones y apelar decisiones importantes. Este prototipo estático no cuenta con esos procesos operativos.",
      "Nenhuma pontuação composta de reputação foi aprovada. As pessoas devem poder consultar as evidências, responder, solicitar correções e recorrer de decisões importantes. Este protótipo estático não dispõe desses processos operacionais."
    ],
    "Laurel · Workars profiles section": ["Laurel · sección de perfiles de Workars", "Laurel · seção de perfis da Workars"],
    "Work experiences, with context.": ["Experiencias laborales con contexto.", "Experiências de trabalho com contexto."],
    "Laurel is the proposed profiles section of Workars: the bust of a person or a company, with its wall of comments and reviews — every one a Triumphal Crown — its portfolios of work, and the Aura Trust reputation system. The same Laurel profile can be reached through Opportunities. This is a concept, not a confirmed legal ownership structure.": [
      "Laurel es la sección de perfiles propuesta de Workars: el busto de una persona o de una empresa, con su muro de comentarios y reseñas — cada uno una Corona Triunfal — sus portafolios de trabajo y el sistema de reputación Aura Trust. Se puede llegar al mismo perfil de Laurel desde Oportunidades. Es un concepto, no una estructura legal de propiedad confirmada.",
      "Laurel é a seção de perfis proposta da Workars: o busto de uma pessoa ou de uma empresa, com seu mural de comentários e avaliações — cada um uma Coroa Triunfal — seus portfólios de trabalho e o sistema de reputação Aura Trust. É possível acessar o mesmo perfil do Laurel por Oportunidades. Este é um conceito, não uma estrutura jurídica de propriedade confirmada."
    ],
    "A proposed Laurel": ["Laurel propuesto", "Laurel proposto"],
    "Reports should be understood, not treated as proof.": ["Los informes deben entenderse, no tratarse como pruebas.", "As denúncias devem ser compreendidas, não tratadas como provas."],
    "A report could create an unclaimed mini-profile for its subject. That status would mean only that a report was submitted; it would not confirm the subject exists, is correctly identified, or that an allegation is true.": [
      "Un informe podría crear un miniperfil sin reclamar para la persona o entidad mencionada. Ese estado solo indicaría que se envió un informe; no confirmaría que el sujeto existe, está bien identificado ni que la alegación sea cierta.",
      "Uma denúncia poderia criar um miniperfil não reivindicado para a pessoa ou entidade mencionada. Esse status indicaria apenas que uma denúncia foi enviada; não confirmaria que o sujeito existe, foi identificado corretamente ou que a alegação seja verdadeira."
    ],
    "Separate first-person experience, opinion, allegation, and independently corroborated evidence. A contributor identity check would not prove the content of a report.": [
      "Distingue los relatos en primera persona, las opiniones, las alegaciones y las evidencias corroboradas de forma independiente. Verificar la identidad de quien participa no demostraría que el contenido de un informe es cierto.",
      "Diferencie relatos em primeira pessoa, opiniões, alegações e evidências corroboradas de forma independente. Verificar a identidade de quem participa não provaria que o conteúdo de uma denúncia é verdadeiro."
    ],
    "Proposed boundaries": ["Límites propuestos", "Limites propostos"],
    "No single score or verdict": ["Sin una puntuación o veredicto único", "Sem uma pontuação ou veredito único"],
    "Keep identity checks separate from evidence review.": ["Mantén separadas las verificaciones de identidad y la revisión de evidencias.", "Mantenha as verificações de identidade separadas da análise de evidências."],
    "Show context, source, status, date, and limits.": ["Muestra el contexto, la fuente, el estado, la fecha y los límites.", "Mostre o contexto, a fonte, o status, a data e os limites."],
    "Provide correction, safety, and appeal routes.": ["Ofrece vías de corrección, seguridad y apelación.", "Ofereça canais de correção, segurança e recurso."],
    "Do not convert a report into Aura Trust Points.": ["No conviertas un informe en Aura Trust Points.", "Não transforme uma denúncia em Aura Trust Points."],
    "Static illustrations · fictional only": ["Ilustraciones estáticas · solo ficticias", "Ilustrações estáticas · apenas fictícias"],
    "What a Laurel report might show": ["Qué podría mostrar un informe Laurel", "O que uma denúncia Laurel poderia mostrar"],
    "These are invented examples for layout review, not user submissions, evidence, accusations, or real profiles.": [
      "Son ejemplos inventados para revisar el diseño; no son envíos de usuarios, evidencias, acusaciones ni perfiles reales.",
      "São exemplos inventados para revisar o layout; não são envios de usuários, evidências, acusações ou perfis reais."
    ],
    "Fictional worker · unclaimed mini-profile": ["Trabajador ficticio · miniperfil sin reclamar", "Trabalhador fictício · miniperfil não reivindicado"],
    "Example: project scope changed late": ["Ejemplo: el alcance del proyecto cambió tarde", "Exemplo: o escopo do projeto mudou perto do prazo"],
    "Type:": ["Tipo:", "Tipo:"],
    "First-person experience · fictional and uncorroborated": ["Relato en primera persona · ficticio y sin corroboración", "Relato em primeira pessoa · fictício e sem corroboração"],
    "“The work plan changed close to the handoff, which made it harder to schedule the next steps.”": [
      "«El plan de trabajo cambió poco antes de la entrega, lo que dificultó programar los siguientes pasos».",
      "“O plano de trabalho mudou pouco antes da entrega, o que dificultou o planejamento das próximas etapas.”"
    ],
    "Subject identity: not verified · Report truth: not established": ["Identidad del sujeto: sin verificar · Veracidad del informe: no establecida", "Identidade do sujeito: não verificada · Veracidade da denúncia: não estabelecida"],
    "No in-Laurel subject reply is shown for an unclaimed profile in the proposed model. This mock does not prevent correction or safety reports.": [
      "En el modelo propuesto, un perfil sin reclamar no muestra respuestas del sujeto dentro de Laurel. Esta maqueta no impide solicitar correcciones ni reportar problemas de seguridad.",
      "No modelo proposto, um perfil não reivindicado não exibe respostas do sujeito dentro do Laurel. Esta simulação não impede solicitações de correção nem denúncias de segurança."
    ],
    "Fictional business · unclaimed mini-profile": ["Empresa ficticia · miniperfil sin reclamar", "Empresa fictícia · miniperfil não reivindicado"],
    "Example: unclear service brief": ["Ejemplo: descripción del servicio poco clara", "Exemplo: descrição do serviço pouco clara"],
    "Opinion about a fictional interaction · not independently corroborated": ["Opinión sobre una interacción ficticia · sin corroboración independiente", "Opinião sobre uma interação fictícia · sem corroboração independente"],
    "“A written scope would have made the service expectations easier to understand.”": [
      "«Un alcance por escrito habría facilitado entender las expectativas del servicio».",
      "“Um escopo por escrito teria facilitado a compreensão das expectativas do serviço.”"
    ],
    "A future report would need context and a fair review path. No report or profile can be created through this page.": [
      "Un informe futuro necesitaría contexto y un proceso de revisión justo. Esta página no permite crear informes ni perfiles.",
      "Uma denúncia futura precisaria de contexto e de um processo de análise justo. Esta página não permite criar denúncias ou perfis."
    ],
    "Pseudonymous participation · future concept": ["Participación con seudónimo · concepto futuro", "Participação pseudônima · conceito futuro"],
    "Verification is not a promise of anonymity.": ["La verificación no garantiza el anonimato.", "A verificação não garante anonimato."],
    "A future design might allow a verified contributor to appear under a public pseudonym. The service would still need to minimize and protect any retained identity data, define access and retention, and explain applicable disclosure and safety exceptions. None of that exists here.": [
      "Un diseño futuro podría permitir que una persona cuya identidad se haya verificado aparezca con un seudónimo público. Aun así, el servicio tendría que minimizar y proteger los datos de identidad que conserve, definir quién accede a ellos y durante cuánto tiempo, y explicar las excepciones legales y de seguridad aplicables. Nada de eso existe aquí.",
      "Um projeto futuro poderia permitir que uma pessoa com identidade verificada aparecesse usando um pseudônimo público. Ainda assim, o serviço precisaria minimizar e proteger os dados de identidade retidos, definir acesso e prazo de retenção e explicar as exceções legais e de segurança aplicáveis. Nada disso existe aqui."
    ],
    "Subject responses · future concept": ["Respuestas del sujeto · concepto futuro", "Respostas do sujeito · conceito futuro"],
    "Replies do not replace correction.": ["Responder no sustituye la corrección.", "Responder não substitui a correção."],
    "The requested design allows a subject to reply inside Laurel only through a verified subject profile. Separate correction, mistaken-identity, privacy, safety, and appeal routes must remain available, including for unclaimed profiles. No route is currently operational.": [
      "El diseño solicitado permite que un sujeto responda dentro de Laurel únicamente mediante un perfil verificado. Deben seguir disponibles vías independientes para solicitar correcciones, denunciar una identidad equivocada o plantear problemas de privacidad, seguridad y apelación, incluso en perfiles sin reclamar. Actualmente no hay ningún proceso operativo.",
      "O projeto solicitado permite que o sujeito responda dentro do Laurel somente por meio de um perfil verificado. Devem continuar disponíveis canais separados para solicitar correções, denunciar identidade equivocada ou relatar questões de privacidade, segurança e recurso, inclusive em perfis não reivindicados. Atualmente, nenhum canal está operacional."
    ],
    "Before any real launch": ["Antes de un lanzamiento real", "Antes de qualquer lançamento real"],
    "Profiles · a wall of work": ["Perfiles · un muro de trabajos", "Perfis · um mural de trabalhos"],
    "01 · Evidence": ["01 · Evidencias", "01 · Evidências"],
    "02 · Laurel wall": ["02 · Muro Laurel", "02 · Mural Laurel"],
    "03 · Choice & correction": ["03 · Elección y corrección", "03 · Escolha e correção"],
    "Laurel would need qualified legal, privacy, security, and operational review; human moderation; narrowly scoped verification; a fair response and appeal process; and clear retention/removal rules. The concept does not promise that claims are true, that content can never be removed, or that any contributor has legal immunity. Veritas Core content review would not automatically determine a person's reputation.": [
      "Antes de un lanzamiento real, Laurel necesitaría revisión jurídica, de privacidad, seguridad y operaciones por especialistas; moderación humana; verificaciones de alcance limitado; un proceso justo de respuesta y apelación; y reglas claras de conservación y eliminación. El concepto no garantiza que las afirmaciones sean ciertas, que el contenido nunca pueda eliminarse ni que quienes participan tengan inmunidad legal. La revisión de contenido de Veritas Core no determinaría automáticamente la reputación de una persona.",
      "Antes de um lançamento real, Laurel precisaria de análise jurídica, de privacidade, segurança e operação por profissionais qualificados; moderação humana; verificações de escopo limitado; um processo justo de resposta e recurso; e regras claras de retenção e remoção. O conceito não garante que as alegações sejam verdadeiras, que o conteúdo nunca possa ser removido ou que qualquer participante tenha imunidade jurídica. A análise de conteúdo do Veritas Core não determinaria automaticamente a reputação de uma pessoa."
    ],
    "Let every worker show the work behind their experience.": ["Que cada trabajador pueda mostrar el trabajo detrás de su experiencia.", "Permita que cada trabalhador mostre o trabalho por trás de sua experiência."],
    "A Laurel profile is the bust of a person or a company: its wall of work — the portfolio — its wall of comments and reviews connected to work, and its Aura Trust reputation. The same profile can be discovered through Opportunities. Each comment or review on that wall is called a Triumphal Crown.": [
      "Un perfil de Laurel es el busto de una persona o de una empresa: su muro de trabajo — el portafolio — su muro de comentarios y reseñas relacionados con el trabajo, y su reputación Aura Trust. El mismo perfil se puede encontrar en Oportunidades. Cada comentario o reseña de ese muro se llama Corona Triunfal.",
      "Um perfil do Laurel é o busto de uma pessoa ou de uma empresa: seu mural de trabalho — o portfólio — seu mural de comentários e avaliações relacionados ao trabalho, e sua reputação Aura Trust. O mesmo perfil pode ser encontrado em Oportunidades. Cada comentário ou avaliação desse mural é chamado de Coroa Triunfal."
    ],
    "One item per piece of work": ["Un elemento por cada trabajo", "Um item para cada trabalho"],
    "Workers could add authorized proof such as a deliverable excerpt, project description, credential, or outcome, with dates and role clearly described.": [
      "Los trabajadores podrían añadir pruebas autorizadas, como un fragmento de un entregable, la descripción de un proyecto, una credencial o un resultado, indicando claramente las fechas y su función.",
      "Os trabalhadores poderiam adicionar evidências autorizadas, como um trecho de uma entrega, a descrição de um projeto, uma credencial ou um resultado, com datas e função claramente descritas."
    ],
    "One shared wall on the profile": ["Un muro compartido en el perfil", "Um mural compartilhado no perfil"],
    "Each comment or review is a Triumphal Crown linked to a relevant work interaction. A reviewer’s role and the limits of any verification should be clear; the profile and wall are concepts, not active accounts.": [
      "Cada comentario o reseña es una Corona Triunfal vinculada a una interacción laboral pertinente. La función de quien reseña y los límites de cualquier verificación deben quedar claros; el perfil y el muro son conceptos, no cuentas activas.",
      "Cada comentário ou avaliação é uma Coroa Triunfal vinculada a uma interação de trabalho relevante. A função de quem avalia e os limites de qualquer verificação devem estar claros; o perfil e o mural são conceitos, não contas ativas."
    ],
    "Respect permissions and privacy": ["Respeta los permisos y la privacidad", "Respeite as permissões e a privacidade"],
    "Workers need control over what they share, a way to correct factual errors, and protections against exposing client-confidential material or sensitive personal data.": [
      "Los trabajadores necesitan controlar lo que comparten, poder corregir errores de hecho y contar con protección para no exponer material confidencial de clientes ni datos personales sensibles.",
      "Os trabalhadores precisam controlar o que compartilham, ter meios para corrigir erros factuais e contar com proteção contra a exposição de material confidencial de clientes ou dados pessoais sensíveis."
    ],
    "Illustrative examples": ["Ejemplos ilustrativos", "Exemplos ilustrativos"],
    "Work can look different across industries.": ["El trabajo puede ser distinto en cada sector.", "O trabalho pode ser diferente em cada área."],
    "These examples show how opportunity descriptions might be structured. They are not listings, offers, or market research.": [
      "Estos ejemplos muestran cómo podrían organizarse las descripciones de oportunidades. No son ofertas publicadas, propuestas de empleo ni estudios de mercado.",
      "Estes exemplos mostram como as descrições de oportunidades poderiam ser organizadas. Não são vagas, ofertas ou pesquisas de mercado."
    ],
    "Technology · example only": ["Tecnología · solo ejemplo", "Tecnologia · apenas exemplo"],
    "Prototype usability review": ["Revisión de usabilidad de un prototipo", "Análise de usabilidade de um protótipo"],
    "Illustrative scope: review a sample interface and document usability observations. No project is open.": [
      "Alcance ilustrativo: revisar una interfaz de muestra y documentar observaciones de usabilidad. No hay ningún proyecto abierto.",
      "Escopo ilustrativo: analisar uma interface de exemplo e documentar observações de usabilidade. Não há projeto aberto."
    ],
    "Professional services · example only": ["Servicios profesionales · solo ejemplo", "Serviços profissionais · apenas exemplo"],
    "Operations process map": ["Mapa de procesos operativos", "Mapeamento de processos operacionais"],
    "Illustrative scope: map a fictional team's intake process and suggest clear handoffs. No client is seeking this service.": [
      "Alcance ilustrativo: mapear el proceso de recepción de solicitudes de un equipo ficticio y proponer traspasos claros. Ningún cliente busca este servicio.",
      "Escopo ilustrativo: mapear o processo de recebimento de demandas de uma equipe fictícia e sugerir transições claras. Nenhum cliente está procurando esse serviço."
    ],
    "Skilled trades · example only": ["Oficios especializados · solo ejemplo", "Ofícios especializados · apenas exemplo"],
    "Equipment maintenance plan": ["Plan de mantenimiento de equipos", "Plano de manutenção de equipamentos"],
    "Illustrative scope: prepare a generic maintenance checklist for a fictional small workshop. No real site or equipment is involved.": [
      "Alcance ilustrativo: preparar una lista genérica de mantenimiento para un pequeño taller ficticio. No se trata de un lugar ni de equipos reales.",
      "Escopo ilustrativo: preparar uma lista genérica de manutenção para uma pequena oficina fictícia. Não envolve local ou equipamento real."
    ],
    "Local services · example only": ["Servicios locales · solo ejemplo", "Serviços locais · apenas exemplo"],
    "Community event support": ["Apoyo para un evento comunitario", "Apoio a um evento comunitário"],
    "Illustrative scope: draft a sample run-of-show and volunteer handoff plan. No event is scheduled.": [
      "Alcance ilustrativo: redactar un programa de muestra y un plan de coordinación de voluntariado. No hay ningún evento programado.",
      "Escopo ilustrativo: elaborar uma programação de exemplo e um plano de transição entre voluntários. Não há evento agendado."
    ],
    "Education · example only": ["Educación · solo ejemplo", "Educação · apenas exemplo"],
    "Beginner learning materials": ["Materiales de aprendizaje inicial", "Materiais introdutórios de aprendizagem"],
    "Illustrative scope: organize an introductory lesson outline and practice exercise. No learner records are used.": [
      "Alcance ilustrativo: organizar el esquema de una lección introductoria y un ejercicio práctico. No se utilizan registros de estudiantes.",
      "Escopo ilustrativo: organizar um roteiro de aula introdutória e um exercício prático. Nenhum registro de estudante é usado."
    ],
    "Creative practice · example only": ["Práctica creativa · solo ejemplo", "Prática criativa · apenas exemplo"],
    "Visual identity exploration": ["Exploración de identidad visual", "Exploração de identidade visual"],
    "Illustrative scope: create a fictional moodboard and explain the design decisions. This is one industry example among many.": [
      "Alcance ilustrativo: crear un tablero de inspiración ficticio y explicar las decisiones de diseño. Es solo un ejemplo entre muchos sectores.",
      "Escopo ilustrativo: criar um painel de referências fictício e explicar as decisões de design. Este é apenas um exemplo entre muitas áreas."
    ],
    "Sample profile · fictional": [
      "Perfil de ejemplo · ficticio",
      "Perfil de exemplo · fictício"
    ],
    "Work, with its own context": ["El trabajo, con su propio contexto", "Trabalho com contexto próprio"],
    "Find this Laurel profile through Opportunities. Its wall holds comments and reviews about work — each one a Triumphal Crown. Its portfolios show the work behind them, and Aura Trust is its reputation system.": [
      "Encuentra este perfil de Laurel en Oportunidades. Su muro guarda comentarios y reseñas sobre el trabajo: cada uno es una Corona Triunfal. Sus portafolios muestran el trabajo detrás de ellos, y Aura Trust es su sistema de reputación.",
      "Encontre este perfil do Laurel em Oportunidades. Seu muro guarda comentários e avaliações sobre o trabalho — cada um é uma Coroa Triunfal. Seus portfólios mostram o trabalho por trás deles, e o Aura Trust é seu sistema de reputação."
    ],
    "Technology · fictional example": ["Tecnología · ejemplo ficticio", "Tecnologia · exemplo fictício"],
    "Small business scheduling prototype": ["Prototipo de agenda para una pequeña empresa", "Protótipo de agenda para uma pequena empresa"],
    "Role:": ["Función:", "Função:"],
    "Interface prototyping ·": ["Prototipado de interfaces ·", "Prototipagem de interfaces ·"],
    "Screen-flow prototype. No client material included.": [
      "Prototipo de flujo de pantallas. Sin material de clientes.",
      "Protótipo de fluxo de telas. Sem material de clientes."
    ],
    "Local services · fictional example": ["Servicios locales · ejemplo ficticio", "Serviços locais · exemplo fictício"],
    "Community event coordination": ["Coordinación de un evento comunitario", "Coordenação de evento comunitário"],
    "Operations support ·": ["Apoyo operativo ·", "Suporte operacional ·"],
    "Event checklist and public plan. No personal or venue details.": [
      "Lista de verificación y plan público del evento. Sin datos personales ni del lugar.",
      "Checklist e plano público do evento. Sem dados pessoais ou do local."
    ],
    "Education · fictional example": ["Educación · ejemplo ficticio", "Educação · exemplo fictício"],
    "Introductory spreadsheet workshop": ["Taller introductorio de hojas de cálculo", "Oficina introdutória de planilhas"],
    "Learning materials support ·": ["Apoyo para materiales de aprendizaje ·", "Apoio a materiais de aprendizagem ·"],
    "Lesson outline and sample exercise. No learner records.": [
      "Esquema de lección y ejercicio de ejemplo. Sin registros de estudiantes.",
      "Roteiro de aula e exercício de exemplo. Sem registros de alunos."
    ],
    "Laurel wall": ["Muro de Laureles · muro Laurel", "Mural de Laureles · mural Laurel"],
    "Fictional demo only": ["Solo demostración ficticia", "Apenas demonstração fictícia"],
    "Each comment or review here is a Triumphal Crown. These are fictional, and this wall cannot accept posts.": [
      "Cada comentario o reseña aquí es una Corona Triunfal. Estos son ficticios y este muro no puede recibir publicaciones.",
      "Cada comentário ou avaliação aqui é uma Coroa Triunfal. Estes são fictícios e este muro não pode receber publicações."
    ],
    "Positive Triumphal Crown": ["Corona Triunfal positiva", "Coroa Triunfal positiva"],
    "“The handoff made the next steps easier to understand.”": [
      "«La entrega facilitó entender los siguientes pasos».",
      "“A transição facilitou a compreensão das próximas etapas.”"
    ],
    "Neutral Triumphal Crown": ["Corona Triunfal neutral", "Coroa Triunfal neutra"],
    "“The schedule shifted by a day; the update was clear.”": [
      "«El cronograma se movió un día; la actualización fue clara».",
      "“O cronograma mudou em um dia; a atualização foi clara.”"
    ],
    "Negative Triumphal Crown": ["Corona Triunfal negativa", "Coroa Triunfal negativa"],
    "Operations support · Not verified": [
      "Apoyo operativo · Demostración ficticia · Sin verificar",
      "Suporte operacional · Demonstração fictícia · Não verificado"
    ],
    "Project coordination · Not verified": [
      "Coordinación de proyectos · Demostración ficticia · Sin verificar",
      "Coordenação de projetos · Demonstração fictícia · Não verificado"
    ],
    "Digital support · Not verified": [
      "Soporte digital · Demostración ficticia · Sin verificar",
      "Suporte digital · Demonstração fictícia · Não verificado"
    ],
    "Institution / entity · Not verified": [
      "Institución / entidad · Demostración ficticia · Sin verificar",
      "Instituição / entidade · Demonstração fictícia · Não verificada"
    ],
    "“I needed the scope clarified before the handoff.”": [
      "«Necesitaba que aclararan el alcance antes de la entrega».",
      "“Eu precisava que o escopo fosse esclarecido antes da entrega.”"
    ],
    "Profile type": [
      "Tipo de perfil",
      "Tipo de perfil"
    ],
    "Try a profile type": [
      "Prueba un tipo de perfil",
      "Experimente um tipo de perfil"
    ],
    "Not specified / neutral": ["No especificado / neutral", "Não especificado / neutro"],
    "Man": ["Hombre · ejemplo ficticio", "Homem · exemplo fictício"],
    "Woman": ["Mujer · ejemplo ficticio", "Mulher · exemplo fictício"],
    "Non-binary": ["Persona no binaria · ejemplo ficticio", "Pessoa não binária · exemplo fictício"],
    "Institution / entity": ["Institución / entidad · ejemplo ficticio", "Instituição / entidade · exemplo fictício"],
    "Chosen for this demo, never inferred from a name or appearance.": [
      "Elegido para esta demostración, nunca inferido de un nombre o la apariencia.",
      "Escolhido para esta demonstração, nunca inferido de um nome ou da aparência."
    ],
    "The pendant and leaves only count these fictional entries. No score or Aura Trust Points (ATP) are calculated.": [
      "El colgante y las hojas solo cuentan estas entradas ficticias. No se calcula ninguna puntuación ni Puntos Aura Trust (ATP).",
      "O pingente e as folhas apenas contam estas entradas fictícias. Nenhuma pontuação ou Pontos Aura Trust (ATP) são calculados."
    ],
    "Triumphal Crowns": ["Coronas Triunfales", "Coroas Triunfais"],
    "Aura": ["Aura", "Aura"],
    "No score in this demo": ["Esta demostración no muestra puntuación", "Esta demonstração não exibe pontuação"],
    "Aura Trust is a proposed reputation system. Aura Trust Points (ATP) would summarize checkable evidence from real work. Nothing is approved or calculated yet, so this demo has no score. Any future signal needs a source, date, limits, human review, and a correction path.": [
      "Aura Trust es un sistema de reputación propuesto. Los Puntos Aura Trust (ATP) resumirían evidencia verificable de trabajo real. Nada está aprobado ni calculado todavía, así que esta demostración no tiene puntuación. Cualquier señal futura necesita fuente, fecha, límites, revisión humana y una vía de corrección.",
      "O Aura Trust é um sistema de reputação proposto. Os Pontos Aura Trust (ATP) resumiriam evidências verificáveis de trabalho real. Nada está aprovado ou calculado ainda, então esta demonstração não tem pontuação. Qualquer sinal futuro precisa de fonte, data, limites, revisão humana e um caminho de correção."
    ],
    "Examples are not verified": ["Los ejemplos no están verificados", "Os exemplos não foram verificados"],
    "Comments are fictional": [
      "Los comentarios son ficticios",
      "Os comentários são fictícios"
    ],
    "Evidence needs permission to share": [
      "La evidencia necesita permiso para compartirse",
      "A evidência precisa de permissão para ser compartilhada"
    ],
    "Designed for every field": ["Diseñado para todos los sectores", "Projetado para todas as áreas"],
    "Digital, creative, hands-on, local, professional, or community-based — workers can show evidence from any field.": [
      "Digital, creativo, manual, local, profesional o comunitario: las personas pueden mostrar evidencia de cualquier campo.",
      "Digital, criativo, manual, local, profissional ou comunitário — as pessoas podem mostrar evidências de qualquer área."
    ],
    "Operations and digital support · Not verified": [
      "Operaciones y soporte digital · Demostración ficticia · Sin verificar",
      "Operações e suporte digital · Demonstração fictícia · Não verificado"
    ],
    "Fictional worker example": ["Trabajador ficticio de ejemplo", "Trabalhador fictício de exemplo"],
    "Fictional organization example": ["Organización ficticia de ejemplo", "Organização fictícia de exemplo"],
    "Not specified / neutral": [
      "No especificado / neutral",
      "Não especificado / neutro"
    ],
    "Man · fictional example": [
      "Hombre · ejemplo ficticio",
      "Homem · exemplo fictício"
    ],
    "Woman · fictional example": [
      "Mujer · ejemplo ficticio",
      "Mulher · exemplo fictício"
    ],
    "Non-binary · fictional example": [
      "No binario · ejemplo ficticio",
      "Não binário · exemplo fictício"
    ],
    "not specified, neutral": [
      "no especificado, neutral",
      "não especificado, neutro"
    ],
    "man, selected for this demo": [
      "hombre, seleccionado para esta demostración",
      "homem, selecionado para esta demonstração"
    ],
    "woman, selected for this demo": [
      "mujer, seleccionada para esta demostración",
      "mulher, selecionada para esta demonstração"
    ],
    "non-binary, selected for this demo": [
      "no binario, seleccionado para esta demostración",
      "não binário, selecionado para esta demonstração"
    ],
    "institution or entity, selected for this demo": [
      "institución o entidad, seleccionada para esta demostración",
      "instituição ou entidade, selecionada para esta demonstração"
    ],
    "Fictional client": ["Cliente ficticio", "Cliente fictício"],
    "Fictional organizer": ["Organizador ficticio", "Organizador fictício"],
    "Fictional employer": ["Empleador ficticio", "Empregador fictício"],
    "The schedule shifted by a day; the update was clear.": ["El cronograma se movió un día; la actualización fue clara.", "O cronograma mudou em um dia; a atualização foi clara."],
    "Example customer-support workflow": ["Flujo de atención al cliente de ejemplo", "Fluxo de atendimento ao cliente de exemplo"],
    "Fictional local service project": ["Proyecto ficticio de servicio local", "Projeto fictício de serviço local"],
    "fictional Triumphal Crown": ["Corona Triunfal ficticia", "Coroa Triunfal fictícia"],
    "fictional Triumphal Crowns": ["Coronas Triunfales ficticias", "Coroas Triunfais fictícias"],
    "{count} fictional Triumphal Crowns": ["{count} Coronas Triunfales ficticias", "{count} Coroas Triunfais fictícias"],
    "{positive} · {neutral} · {negative}": [
      "{positive} · {neutral} · {negative}",
      "{positive} · {neutral} · {negative}"
    ],
    "Demo only: {count} fictional Triumphal Crowns ({positive} positive, {neutral} neutral, {negative} negative). No score is calculated.": [
      "Solo demostración: {count} Coronas Triunfales ficticias ({positive}, {neutral} y {negative}). No se calcula ninguna puntuación.",
      "Apenas demonstração: {count} Coroas Triunfais fictícias ({positive}, {neutral} e {negative}). Não se calcula nenhuma pontuação."
    ],
    "Demo statuette; profile type: {type}. Selected, not inferred.": [
      "Estatuilla de demostración; tipo de perfil: {type}. Seleccionado, no inferido.",
      "Estatueta de demonstração; tipo de perfil: {type}. Selecionado, não inferido."
    ],
    "1 positive · 1 neutral · 1 negative": [
      "1 positivo · 1 neutral · 1 negativo",
      "1 positivo · 1 neutro · 1 negativo"
    ],
    "Fictional Triumphal Crown examples": ["Ejemplos ficticios de Coronas Triunfales", "Exemplos fictícios de Coroas Triunfais"],
    "Neutral statuette for a fictional profile": ["Estatuilla neutral para un perfil ficticio", "Estatueta neutra para um perfil fictício"],
    "Fictional Triumphal Crown count": ["Cantidad ficticia de Coronas Triunfales", "Quantidade fictícia de Coroas Triunfais"],
    "Aura score: no score in this demo. Open Aura Trust information.": [
      "Puntuación de Aura: esta demostración no muestra puntuación. Abre la información de Aura Trust.",
      "Pontuação do Aura: esta demonstração não exibe pontuação. Abra as informações do Aura Trust."
    ],
    "Aura Trust and ATP information": ["Información sobre Aura Trust y ATP", "Informações sobre Aura Trust e ATP"],
    "Workars.com | Work with context": ["Workars.com | Trabajo con contexto", "Workars.com | Trabalho com contexto"],
    "Workars.com | Opportunities": ["Workars.com | Oportunidades", "Workars.com | Oportunidades"],
    "Workars.com | Profiles": ["Workars.com | Perfiles", "Workars.com | Perfis"],
    "Workars.com | Sample profile and Laurel wall": ["Workars.com | Perfil de ejemplo y muro Laurel", "Workars.com | Perfil de exemplo e mural Laurel"],
    "Workars.com | Example opportunities": ["Workars.com | Oportunidades de ejemplo", "Workars.com | Oportunidades de exemplo"],
    "Aura | Workars.com": ["Aura | Workars.com — contexto laboral", "Aura | Workars.com — contexto de trabalho"],
    "Laurel | Workars.com": ["Laurel | Workars.com — experiencias laborales", "Laurel | Workars.com — experiências de trabalho"],
    "Workars.com is a static concept for discovering work and showing project-based profiles.": [
      "Workars.com es un concepto estático para descubrir trabajo y mostrar perfiles organizados por proyectos.",
      "Workars.com é um conceito estático para descobrir trabalho e apresentar perfis organizados por projeto."
    ],
    "Explore opportunity paths in the Workars.com concept prototype.": [
      "Explora áreas laborales en el prototipo conceptual de Workars.com.",
      "Explore áreas de trabalho no protótipo conceitual da Workars.com."
    ],
    "A project-by-project profile wall concept for workers across industries.": [
      "Un concepto de muro de perfiles, organizado por proyectos, para trabajadores de distintos sectores.",
      "Um conceito de mural de perfis organizado por projeto para trabalhadores de diferentes áreas."
    ],
    "Laurel is the proposed Workars profiles section: the bust of a person or a company, with its wall of comments, its portfolios, and Aura Trust. Examples are fictional; no reports or verification are active.": [
      "Laurel es la sección de perfiles propuesta de Workars: el busto de una persona o de una empresa, con su muro de comentarios, sus portafolios y Aura Trust. Los ejemplos son ficticios; no hay informes ni verificaciones activos.",
      "Laurel é a seção de perfis proposta da Workars: o busto de uma pessoa ou de uma empresa, com seu mural de comentários, seus portfólios e o Aura Trust. Os exemplos são fictícios; não há denúncias nem verificações ativas."
    ],
    "Fictional Workars profile showing a shared Laurel wall, explicit demo identity types, and fictional sentiment counts.": [
      "Perfil ficticio de Workars que muestra un muro Laurel compartido, tipos de identidad de demostración elegidos explícitamente y recuentos ficticios de opiniones.",
      "Perfil fictício da Workars que mostra um mural Laurel compartilhado, tipos de identidade de demonstração explicitamente escolhidos e contagens fictícias de opiniões."
    ],
    "Fictional work examples across industries for the Workars.com static concept.": [
      "Ejemplos ficticios de trabajo en distintos sectores para el concepto estático de Workars.com.",
      "Exemplos fictícios de trabalho em diferentes áreas para o conceito estático da Workars.com."
    ]
  };

  const metadata = {
    "privacy.html": {
      title: ["Privacidad | Workars.com", "Privacidade | Workars.com"],
      description: ["Borrador de planificación del aviso de privacidad de Workars. No es un servicio activo ni asesoría legal.", "Rascunho de planejamento do aviso de privacidade da Workars. Não é um serviço ativo nem aconselhamento jurídico."]
    },
    "terms.html": {
      title: ["Términos | Workars.com", "Termos | Workars.com"],
      description: ["Borrador de planificación de los términos de Workars. No es asesoría legal ni un acuerdo vinculante.", "Rascunho de planejamento dos termos da Workars. Não é aconselhamento jurídico nem um acordo vinculante."]
    },
    "index.html": {
      title: ["Workars.com | Trabajo con contexto", "Workars.com | Trabalho com contexto"],
      description: [
        "Workars.com es un concepto estático para descubrir trabajo y mostrar perfiles organizados por proyectos.",
        "Workars.com é um conceito estático para descobrir trabalho e apresentar perfis organizados por projeto."
      ]
    },
    "industries.html": {
      title: ["Workars.com | Oportunidades", "Workars.com | Oportunidades"],
      description: ["Explora áreas laborales en el prototipo conceptual de Workars.com.", "Explore áreas de trabalho no protótipo conceitual da Workars.com."]
    },
    "portfolios.html": {
      title: ["Workars.com | Perfiles", "Workars.com | Perfis"],
      description: ["Un concepto de muro de perfiles, organizado por proyectos, para trabajadores de distintos sectores.", "Um conceito de mural de perfis organizado por projeto para trabalhadores de diferentes áreas."]
    },
    "laurel.html": {
      title: ["Laurel | Workars.com — experiencias laborales", "Laurel | Workars.com — experiências de trabalho"],
      description: ["Laurel es la sección de perfiles propuesta de Workars: el busto de una persona o de una empresa, con su muro de comentarios, sus portafolios y Aura Trust. Los ejemplos son ficticios; no hay informes ni verificaciones activos.", "Laurel é a seção de perfis proposta da Workars: o busto de uma pessoa ou de uma empresa, com seu mural de comentários, seus portfólios e o Aura Trust. Os exemplos são fictícios; não há denúncias nem verificações ativas."]
    },
    "profile.html": {
      title: ["Workars.com | Perfil de ejemplo y muro Laurel", "Workars.com | Perfil de exemplo e mural Laurel"],
      description: ["Perfil ficticio de Workars que muestra un muro Laurel compartido, tipos de identidad de demostración elegidos explícitamente y recuentos ficticios de opiniones.", "Perfil fictício da Workars que mostra um mural Laurel compartilhado, tipos de identidade de demonstração explicitamente escolhidos e contagens fictícias de opiniões."]
    },
    "projects.html": {
      title: ["Workars.com | Oportunidades de ejemplo", "Workars.com | Oportunidades de exemplo"],
      description: ["Ejemplos ficticios de trabajo en distintos sectores para el concepto estático de Workars.com.", "Exemplos fictícios de trabalho em diferentes áreas para o conceito estático da Workars.com."]
    },
    "aura.html": {
      title: ["Aura | Workars.com — contexto laboral", "Aura | Workars.com — contexto de trabalho"],
      description: ["Aura Trust es un concepto propuesto por Workars para presentar evidencias contextualizadas y vinculadas al trabajo. No hay puntuación ni integración activas.", "Aura Trust é um conceito proposto pela Workars para apresentar evidências contextualizadas e relacionadas ao trabalho. Não há pontuação nem integração ativas."]
    }
  };

  const localeIndex = { en: -1, es: 0, pt: 1 };
  const supported = new Set(["en", "es", "pt"]);
  const params = new URLSearchParams(window.location.search);
  let language = params.get("lang");
  if (!supported.has(language)) {
    try {
      language = window.localStorage.getItem("workars-language");
    } catch {
      language = "en";
    }
  }
  if (!supported.has(language)) language = "en";

  function translate(text) {
    const entry = entries[text];
    return entry && language !== "en" ? entry[localeIndex[language]] : text;
  }

  function translatePage() {
    const langTag = language === "pt" ? "pt-BR" : language;
    document.documentElement.lang = langTag;
    window.workarsLanguage = language;
    window.workarsTranslateText = translate;

    const file = window.location.pathname.split("/").pop() || "index.html";
    const page = metadata[file];
    if (page) {
      if (language !== "en") document.title = page.title[localeIndex[language]];
      const description = document.querySelector('meta[name="description"]');
      if (description && language !== "en") {
        description.content = page.description[localeIndex[language]];
      }
    }

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (/^(SCRIPT|STYLE)$/.test(node.parentElement?.tagName || "")) continue;
      const raw = node.nodeValue;
      const content = raw.trim();
      const translated = translate(content);
      if (translated !== content) {
        const leading = raw.match(/^\s*/)[0];
        const trailing = raw.match(/\s*$/)[0];
        node.nodeValue = `${leading}${translated}${trailing}`;
      }
    }

    for (const element of document.body.querySelectorAll("[aria-label], [alt], [title], [placeholder]")) {
      for (const attribute of ["aria-label", "alt", "title", "placeholder"]) {
        const value = element.getAttribute(attribute);
        if (value) element.setAttribute(attribute, translate(value));
      }
    }

    const nav = document.querySelector(".container.nav");
    if (nav && !document.getElementById("workars-language")) {
      const wrapper = document.createElement("div");
      wrapper.className = "language-switcher workars-language-switcher";
      const label = document.createElement("label");
      label.htmlFor = "workars-language";
      label.textContent = translate("Language");
      const select = document.createElement("select");
      select.id = "workars-language";
      select.setAttribute("aria-label", label.textContent);
      for (const [value, text] of [["en", "English"], ["es", "Español"], ["pt", "Português"]]) {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = text;
        select.append(option);
      }
      select.value = language;
      select.addEventListener("change", () => {
        language = select.value;
        try {
          window.localStorage.setItem("workars-language", language);
        } catch {
          // The URL remains the language source when storage is unavailable.
        }
        const next = new URL(window.location.href);
        next.searchParams.set("lang", language);
        window.location.assign(next.href);
      });
      wrapper.append(label, select);
      const actions = document.createElement("div");
      actions.className = "workars-nav-actions";
      const cta = nav.querySelector(".workars-nav-cta");
      if (cta) actions.append(cta);
      actions.append(wrapper);
      nav.append(actions);
    }

    for (const link of document.querySelectorAll("a[href]")) {
      const url = new URL(link.getAttribute("href"), window.location.href);
      if (url.origin !== window.location.origin) continue;
      if (/\.md$/i.test(url.pathname) && language !== "en") {
        url.pathname = url.pathname.replace(/\.md$/i, `.${language}.md`);
        url.search = "";
      } else if (/\.html$/i.test(url.pathname) || url.pathname.endsWith("/")) {
        if (language === "en") url.searchParams.delete("lang");
        else url.searchParams.set("lang", language);
      }
      link.setAttribute("href", `${url.pathname}${url.search}${url.hash}`);
    }
    window.dispatchEvent(new Event("workars:language-ready"));
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", translatePage, { once: true });
  } else {
    translatePage();
  }
  window.addEventListener("workars:content-updated", translatePage);
})();
