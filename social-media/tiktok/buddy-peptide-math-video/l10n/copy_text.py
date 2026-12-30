# Spanish (es-MX) and Portuguese (pt-BR) copy for the December 8-post plan.
# Each row: (exact English source fragment, Spanish, Portuguese).

VO = {
 'p01': {
  'es': "Un estudio en ratones es una pregunta, no una respuesta. Investigadores siguieron setenta y seis estudios en animales muy citados, de revistas líderes. Todos reportaron un resultado positivo. Luego revisaron qué pasó en personas. Veintiocho se confirmaron en ensayos aleatorizados en humanos. Eso es el treinta y siete por ciento. Catorce fueron contradichos. Y treinta y cuatro nunca se habían probado en personas. Un detalle sobresalió. Los estudios que probaron más de una cantidad tuvieron más probabilidad de repetirse. Los autores recomiendan cautela al pasar hallazgos de animales a personas. Síguenos para más.",
  'pt': "Um estudo em camundongos é uma pergunta, não uma resposta. Pesquisadores acompanharam setenta e seis estudos em animais muito citados, de revistas importantes. Todos relataram um resultado positivo. Depois verificaram o que aconteceu em pessoas. Vinte e oito foram confirmados em ensaios randomizados em humanos. Isso é trinta e sete por cento. Catorze foram contrariados. E trinta e quatro nunca tinham sido testados em pessoas. Um detalhe chamou atenção. Os estudos que testaram mais de uma quantidade tiveram mais chance de se repetir. Os autores recomendam cautela ao levar achados de animais para pessoas. Siga a gente para ver mais."},
 'p03': {
  'es': "Antes de creerlo, revisa tres lugares. Primero, PubMed. Es el índice de estudios publicados de la Biblioteca Nacional de Medicina de Estados Unidos. Busca la afirmación y mira qué se estudió en realidad, y en quién. Segundo, ClinicalTrials punto gov. Ahí aparecen los estudios registrados. Tercero, DailyMed. Reúne las etiquetas oficiales presentadas ante la FDA para productos aprobados. Si una afirmación no aparece en ninguno de los tres, pregunta de dónde salió. Síguenos para más.",
  'pt': "Antes de acreditar, confira três lugares. Primeiro, o PubMed. É o índice de estudos publicados da Biblioteca Nacional de Medicina dos Estados Unidos. Pesquise a afirmação e veja o que foi realmente estudado, e em quem. Segundo, o ClinicalTrials ponto gov. Ele lista os estudos registrados. Terceiro, o DailyMed. Ele reúne as bulas oficiais enviadas à FDA para produtos aprovados. Se uma afirmação não aparece em nenhum dos três, pergunte de onde ela veio. Siga a gente para ver mais."},
 'p06': {
  'es': "La vida media es un reloj, no una cuenta regresiva. Es el tiempo que tarda una concentración en bajar a la mitad. Después de una vida media, queda la mitad. Después de dos, un cuarto. Después de tres, un octavo. Describe qué tan rápido baja un nivel. No es un horario para nadie. Las preguntas sobre los tiempos son para un profesional clínico. Síguenos para más.",
  'pt': "A meia-vida é um relógio, não uma contagem regressiva. É o tempo para uma concentração cair pela metade. Depois de uma meia-vida, resta a metade. Depois de duas, um quarto. Depois de três, um oitavo. Ela descreve a velocidade com que um nível cai. Não é um cronograma para ninguém. Perguntas sobre horários são para um profissional de saúde. Siga a gente para ver mais."},
 'p07': {
  'es': "Una calculadora hace la aritmética. No puede decidir nada por ti. Dale una cantidad de polvo y una cantidad de líquido, y te devuelve una concentración. Dale una cantidad objetivo, y te devuelve un volumen. Eso es todo: matemáticas. Lo que significan los números le corresponde a un profesional de la salud. Las matemáticas no mienten. Síguenos para más.",
  'pt': "Uma calculadora faz a aritmética. Ela não pode decidir nada por você. Informe uma quantidade de pó e uma quantidade de líquido, e ela devolve uma concentração. Informe uma quantidade desejada, e ela devolve um volume. É só isso: matemática. O que os números significam cabe a um profissional de saúde. A matemática não mente. Siga a gente para ver mais."},
}

SHELL = [
 ('>PEPTIDE SCIENCE<', '>CIENCIA DE PÉPTIDOS<', '>CIÊNCIA DOS PEPTÍDEOS<'),
 ('>FOLLOW US FOR MORE<', '>SÍGUENOS PARA MÁS<', '>SIGA PARA VER MAIS<'),
 ('Educational content. Not medical advice. For research purposes only.', 'Contenido educativo. No es consejo médico. Solo para fines de investigación.', 'Conteúdo educativo. Não é orientação médica. Apenas para fins de pesquisa.'),
]

P01 = SHELL + [
 ("['A MOUSE STUDY', '76 HIGHLY CITED STUDIES', 'THEN IN PEOPLE', 'ONE FEATURE STOOD OUT', 'THE AUTHORS ADVISE']",
  "['UN ESTUDIO EN RATONES', '76 ESTUDIOS MUY CITADOS', 'LUEGO EN PERSONAS', 'UN DETALLE SOBRESALIÓ', 'LOS AUTORES ACONSEJAN']",
  "['UM ESTUDO EM CAMUNDONGOS', '76 ESTUDOS MUITO CITADOS', 'DEPOIS EM PESSOAS', 'UM DETALHE SE DESTACOU', 'OS AUTORES ACONSELHAM']"),
 ('>A QUESTION,<', '>UNA PREGUNTA,<', '>UMA PERGUNTA,<'),
 ('>NOT AN ANSWER<', '>NO UNA RESPUESTA<', '>NÃO UMA RESPOSTA<'),
 ('>EVERY ONE POSITIVE<', '>TODOS POSITIVOS<', '>TODOS POSITIVOS<'),
 ('"CONFIRMED IN HUMAN TRIALS"', '"CONFIRMADOS EN HUMANOS"', '"CONFIRMADOS EM HUMANOS"'),
 ('"CONTRADICTED"', '"CONTRADICHOS"', '"CONTRARIADOS"'),
 ('"NEVER TESTED IN PEOPLE"', '"SIN PROBAR EN PERSONAS"', '"NUNCA TESTADOS EM PESSOAS"'),
 ('>ONE AMOUNT<', '>UNA CANTIDAD<', '>UMA QUANTIDADE<'),
 ('>SEVERAL AMOUNTS<', '>VARIAS CANTIDADES<', '>VÁRIAS QUANTIDADES<'),
 ('>MORE LIKELY TO CARRY OVER<', '>MÁS PROBABLE QUE SE REPITA<', '>MAIS CHANCE DE SE REPETIR<'),
 ('>BE CAUTIOUS<', '>CON CAUTELA<', '>COM CAUTELA<'),
 ('>MOVING ANIMAL FINDINGS TO PEOPLE<', '>AL PASAR HALLAZGOS DE ANIMALES A PERSONAS<', '>AO LEVAR ACHADOS DE ANIMAIS PARA PESSOAS<'),
 ('Highly cited studies, leading journals.<br />Hackam and Redelmeier, JAMA, 2006.', 'Estudios muy citados, revistas líderes.<br />Hackam y Redelmeier, JAMA, 2006.', 'Estudos muito citados, revistas importantes.<br />Hackam e Redelmeier, JAMA, 2006.'),
 ('>A MOUSE STUDY IS<br />A QUESTION<', '>UN ESTUDIO EN RATONES<br />ES UNA PREGUNTA<', '>UM ESTUDO EM CAMUNDONGOS<br />É UMA PERGUNTA<'),
]

REELS = SHELL + [
 # post 3
 ("['INDEX OF PUBLISHED STUDIES', 'REGISTERED STUDIES', 'OFFICIAL LABELS FILED WITH THE FDA']",
  "['ÍNDICE DE ESTUDIOS PUBLICADOS', 'ESTUDIOS REGISTRADOS', 'ETIQUETAS OFICIALES ANTE LA FDA']",
  "['ÍNDICE DE ESTUDOS PUBLICADOS', 'ESTUDOS REGISTRADOS', 'BULAS OFICIAIS ENVIADAS À FDA']"),
 ("['CHECK THREE PLACES', 'PLACE 1', 'PLACE 2', 'PLACE 3', 'STILL NOTHING?']", "['REVISA TRES LUGARES', 'LUGAR 1', 'LUGAR 2', 'LUGAR 3', '¿TODAVÍA NADA?']", "['CONFIRA TRÊS LUGARES', 'LUGAR 1', 'LUGAR 2', 'LUGAR 3', 'AINDA NADA?']"),
 ('<>ASK WHERE<br />IT CAME FROM</>', '<>PREGUNTA DE<br />DÓNDE SALIÓ</>', '<>PERGUNTE DE<br />ONDE VEIO</>'),
 ('>BEFORE YOU BELIEVE IT<', '>ANTES DE CREERLO<', '>ANTES DE ACREDITAR<'),
 ('>WHAT WAS STUDIED. IN WHOM.<', '>QUÉ SE ESTUDIÓ. EN QUIÉN.<', '>O QUE FOI ESTUDADO. EM QUEM.<'),
 ('>NOT FOUND IN ANY OF THE THREE?<', '>¿NO APARECE EN NINGUNO DE LOS TRES?<', '>NÃO APARECE EM NENHUM DOS TRÊS?<'),
 ('>ASK WHERE IT CAME FROM<', '>PREGUNTA DE DÓNDE SALIÓ<', '>PERGUNTE DE ONDE VEIO<'),
 # post 6
 ("['A CLOCK, NOT A COUNTDOWN', 'WHAT HALF-LIFE IS', 'ONE HALF-LIFE', 'TWO HALF-LIVES', 'THREE HALF-LIVES', 'HOW FAST A LEVEL FALLS', 'NOT A SCHEDULE', 'TIMING QUESTIONS']",
  "['UN RELOJ', 'QUÉ ES LA VIDA MEDIA', 'UNA VIDA MEDIA', 'DOS VIDAS MEDIAS', 'TRES VIDAS MEDIAS', 'QUÉ TAN RÁPIDO BAJA', 'NO ES UN HORARIO', 'SOBRE LOS TIEMPOS']",
  "['UM RELÓGIO', 'O QUE É MEIA-VIDA', 'UMA MEIA-VIDA', 'DUAS MEIAS-VIDAS', 'TRÊS MEIAS-VIDAS', 'A VELOCIDADE DA QUEDA', 'NÃO É UM CRONOGRAMA', 'SOBRE HORÁRIOS']"),
 ('<>A CLOCK,<br />NOT A COUNTDOWN</>', '<>UN RELOJ, NO UNA<br />CUENTA REGRESIVA</>', '<>UM RELÓGIO, NÃO UMA<br />CONTAGEM REGRESSIVA</>'),
 ("['', '', '1/2 LEFT', '1/4 LEFT', '1/8 LEFT']", "['', '', 'QUEDA 1/2', 'QUEDA 1/4', 'QUEDA 1/8']", "['', '', 'RESTA 1/2', 'RESTA 1/4', 'RESTA 1/8']"),
 ('>HALF-LIFE<', '>VIDA MEDIA<', '>MEIA-VIDA<'),
 ('>A CLOCK,<', '>UN RELOJ,<', '>UM RELÓGIO,<'),
 ('>NOT A COUNTDOWN<', '>NO UNA CUENTA REGRESIVA<', '>NÃO UMA CONTAGEM REGRESSIVA<'),
 ('>THE TIME FOR A CONCENTRATION TO FALL TO HALF<', '>EL TIEMPO EN QUE UNA CONCENTRACIÓN BAJA A LA MITAD<', '>O TEMPO PARA UMA CONCENTRAÇÃO CAIR PELA METADE<'),
 ('>HOW FAST A LEVEL FALLS<', '>QUÉ TAN RÁPIDO BAJA UN NIVEL<', '>A VELOCIDADE COM QUE UM NÍVEL CAI<'),
 ('>NOT A SCHEDULE FOR ANYONE<', '>NO ES UN HORARIO PARA NADIE<', '>NÃO É UM CRONOGRAMA PARA NINGUÉM<'),
 ('>QUESTIONS ABOUT TIMING BELONG WITH A CLINICIAN<', '>LAS PREGUNTAS SOBRE TIEMPOS SON PARA UN PROFESIONAL CLÍNICO<', '>PERGUNTAS SOBRE HORÁRIOS SÃO PARA UM PROFISSIONAL DE SAÚDE<'),
 ('>Source: StatPearls', '>Fuente: StatPearls', '>Fonte: StatPearls'),
 # post 7
 ("['THE ARITHMETIC', 'IT CANNOT DECIDE', 'POWDER + LIQUID', 'TARGET AMOUNT', 'THAT IS ALL IT IS', 'WHAT THE NUMBERS MEAN', 'THE MATH DOESN’T LIE']",
  "['LA ARITMÉTICA', 'NO PUEDE DECIDIR', 'POLVO + LÍQUIDO', 'CANTIDAD OBJETIVO', 'ESO ES TODO', 'LO QUE SIGNIFICAN', 'LOS NÚMEROS NO MIENTEN']",
  "['A ARITMÉTICA', 'ELA NÃO DECIDE', 'PÓ + LÍQUIDO', 'QUANTIDADE DESEJADA', 'É SÓ ISSO', 'O QUE SIGNIFICAM', 'A MATEMÁTICA NÃO MENTE']"),
 ('<>THE MATH<br />DOESN&apos;T LIE</>', '<>LAS MATEMÁTICAS<br />NO MIENTEN</>', '<>A MATEMÁTICA<br />NÃO MENTE</>'),
 ('>A CALCULATOR DOES<', '>UNA CALCULADORA HACE<', '>UMA CALCULADORA FAZ<'),
 ('>THE ARITHMETIC<', '>LA ARITMÉTICA<', '>A ARITMÉTICA<'),
 ('>IT CANNOT DECIDE<', '>NO PUEDE DECIDIR<', '>ELA NÃO PODE DECIDIR<'),
 ('>ANYTHING FOR YOU<', '>NADA POR TI<', '>NADA POR VOCÊ<'),
 ('>POWDER AND LIQUID GIVE A CONCENTRATION<', '>POLVO Y LÍQUIDO DAN UNA CONCENTRACIÓN<', '>PÓ E LÍQUIDO DÃO UMA CONCENTRAÇÃO<'),
 ('>Example only.<', '>Solo un ejemplo.<', '>Apenas um exemplo.<'),
 ('>A TARGET AMOUNT GIVES A VOLUME<', '>UNA CANTIDAD OBJETIVO DA UN VOLUMEN<', '>UMA QUANTIDADE DESEJADA DÁ UM VOLUME<'),
 ('>JUST MATH<', '>SOLO MATEMÁTICAS<', '>SÓ MATEMÁTICA<'),
 ('>WHAT THE NUMBERS MEAN<', '>LO QUE SIGNIFICAN LOS NÚMEROS<', '>O QUE OS NÚMEROS SIGNIFICAM<'),
 ('>BELONGS TO A HEALTHCARE PROFESSIONAL<', '>LE CORRESPONDE A UN PROFESIONAL DE LA SALUD<', '>CABE A UM PROFISSIONAL DE SAÚDE<'),
 ('>THE MATH DOESN&apos;T LIE<', '>LAS MATEMÁTICAS NO MIENTEN<', '>A MATEMÁTICA NÃO MENTE<'),
]
# PT-BR decimal comma in the calculator example.
PT_DECIMALS = [('2.5 mg/mL', '2,5 mg/mL'), ('0.4 mL', '0,4 mL')]

CAROUSEL_UI = SHELL[1:] + [
 ('>SWIPE<', '>DESLIZA<', '>ARRASTE<'),
 ("['SYSTEMATIC REVIEW', 'RANDOMIZED TRIAL', 'COHORT / CASE-CONTROL', 'CASE REPORT', 'ANIMAL STUDY', 'CELL DISH']",
  "['REVISIÓN SISTEMÁTICA', 'ENSAYO ALEATORIZADO', 'COHORTE / CASOS Y CONTROLES', 'REPORTE DE CASO', 'ESTUDIO EN ANIMALES', 'CÉLULAS EN PLACA']",
  "['REVISÃO SISTEMÁTICA', 'ENSAIO RANDOMIZADO', 'COORTE / CASO-CONTROLE', 'RELATO DE CASO', 'ESTUDO EM ANIMAIS', 'CÉLULAS EM PLACA']"),
 ('>UNITS</text>', '>UNIDADES</text>', '>UNIDADES</text>'),
 ('>PEPTIDE {peptide}%<', '>PÉPTIDO {peptide}%<', '>PEPTÍDEO {peptide}%<'),
 ('Not peptide: counter-ions, adhered water. Example only.', 'No es péptido: contraiones, agua adherida. Solo un ejemplo.', 'Não é peptídeo: contraíons, água aderida. Apenas um exemplo.'),
 ('>Source: {spec.source}<', '>Fuente: {spec.source}<', '>Fonte: {spec.source}<'),
]

def slide(title, body=None, kicker=None, source=None, kind=None, visual=None):
    return dict(kind=kind, kicker=kicker, title=title, body=body, visual=visual, source=source)

def ladder(*on): return {'kind': 'ladder', 'on': list(on)}
def scale(*m): return {'kind': 'scale', 'marks': list(m)}
BACHEM = 'Bachem FAQ'
HR_ES, HR_PT = 'Hackam y Redelmeier, JAMA, 2006', 'Hackam e Redelmeier, JAMA, 2006'
OX = 'Oxford CEBM, OCEBM Levels of Evidence'

DECKS = {
 'es': {
  'p02': [
   slide('NO TODA LA EVIDENCIA PESA IGUAL', 'Una escalera común, de abajo hacia arriba.', kind='cover'),
   slide('CÉLULAS EN PLACA, LUEGO UN ANIMAL', 'Muestran que un efecto es posible. De 76 estudios en animales muy citados, 28 (37%) se confirmaron en ensayos aleatorizados en humanos.', 'LOS PELDAÑOS DE ABAJO', HR_ES, visual=ladder(4, 5)),
   slide('UN CASO, LUEGO GRUPOS', 'Un reporte de caso describe a una o pocas personas. Los estudios de cohorte y de casos y controles comparan grupos, pero los grupos pueden diferir en cosas que nadie midió.', 'LOS PELDAÑOS DEL MEDIO', visual=ladder(2, 3)),
   slide('UN ENSAYO, LUEGO UNA REVISIÓN', 'Un ensayo aleatorizado asigna a las personas al azar. Una revisión sistemática reúne los ensayos. Oxford pone las revisiones sistemáticas de ensayos aleatorizados en el Nivel 1 para preguntas de tratamiento.', 'LOS PELDAÑOS DE ARRIBA', OX, visual=ladder(0, 1)),
   slide('PUEDE. SE ASOCIA. EN RATONES.', '"Puede" significa posible, no demostrado. "Se asocia" significa que se vio junto, no que lo causa. "En ratones" significa que aún no se probó en personas.', 'LEE LAS PALABRAS DEL TITULAR'),
   slide('UNA GUÍA, NO UN VEREDICTO', 'La propia página de Oxford dice que las jerarquías de evidencia se han usado "con cierta rigidez, y criticado, durante décadas".', 'UNA ADVERTENCIA', OX),
   slide('GUARDA ESTO PARA EL PRÓXIMO TITULAR', kind='end'),
  ],
  'p04': [
   slide('98 POR CIENTO PURO. ¿98 POR CIENTO DE QUÉ?', 'Tres preguntas para cualquier certificado de análisis.', kind='cover'),
   slide('ES UNA PARTE DE UNA SEÑAL', 'La pureza por HPLC es el porcentaje del péptido solicitado respecto al total de material que absorbe a 220 nm.', 'LA PUREZA COMPARA SEÑALES', BACHEM),
   slide('PESO BRUTO VS. NETO', 'El peso bruto incluye el péptido, contraiones y agua adherida. El contenido neto es la fracción que es péptido. Solo un ejemplo: 80 mg de 100 mg de polvo es 80%.', 'EL VIAL TIENE MÁS QUE PÉPTIDO', BACHEM, visual={'kind': 'ratio', 'peptide': 80}),
   slide('¿QUÉ LOTE?', 'El certificado indica un número de lote. Revisa que coincida con el que tienes enfrente.', 'PREGUNTA 1', BACHEM),
   slide('¿QUÉ PRUEBAS?', 'El certificado de un péptido puede incluir espectrometría de masas, pureza por HPLC y un valor de ensayo. Mira cuáles están.', 'PREGUNTA 2', BACHEM),
   slide('¿QUÉ SE QUEDA FUERA?', 'Una cifra de pureza no dice cuánto del polvo es péptido.', 'PREGUNTA 3'),
   slide('GUARDA ESTA LISTA', kind='end'),
  ],
  'p05': [
   slide('20 UNIDADES SON 0.2 mL. TE EXPLICO POR QUÉ.', 'Cómo leer la escala.', kind='cover'),
   slide('100 UNIDADES EN 1 mL', 'U-100 significa 100 unidades por mililitro.', 'QUÉ SIGNIFICA U-100', 'Etiqueta de insulina en DailyMed: "100 units/mL (U-100)"', visual=scale(100)),
   slide('DE UNIDADES A mL', '10 unidades son 0.1 mL. 20 unidades son 0.2 mL. 50 unidades son 0.5 mL.', 'DIVIDE ENTRE 100', visual=scale(10, 20, 50)),
   slide('UN SOLO VOLUMEN', '50 unidades y 0.5 mL son la misma marca en la escala.', 'DOS ETIQUETAS', visual=scale(50)),
   slide('GUARDA LA ESCALA', kind='end'),
  ],
  'p08': [
   slide('SI NO PUEDES LEER LA ETIQUETA, NO PUEDES HACER LA CUENTA', 'Seis palabras, en lenguaje claro.', kind='cover'),
   slide('LIOFILIZADO', 'Secado por congelación. El agua se elimina del material congelado por sublimación.', 'PALABRA 1', 'PMC10383798, liofilización de productos farmacéuticos'),
   slide('DILUYENTE', 'El líquido que se usa para diluir o disolver un fármaco. Una etiqueta dice que está indicado solo para diluir o disolver fármacos.', 'PALABRA 2', 'DailyMed, etiqueta de agua bacteriostática'),
   slide('BACTERIOSTÁTICO', 'Agua estéril con un conservador añadido. Una etiqueta lo llama un conservador bacteriostático.', 'PALABRA 3', 'DailyMed, etiqueta de agua bacteriostática'),
   slide('RECONSTITUIR', 'Diluir o disolver en líquido un fármaco seco. Una etiqueta escribe "reconstituido (diluido o disuelto)".', 'PALABRA 4', 'DailyMed, etiqueta de agua bacteriostática'),
   slide('CONCENTRACIÓN', 'Cantidad por volumen. 5 mg en 2 mL son 2.5 mg/mL.', 'PALABRA 5'),
   slide('UNIDADES', 'En una escala U-100, 100 unidades equivalen a 1 mL.', 'PALABRA 6', 'Etiqueta de insulina en DailyMed'),
   slide('¿QUÉ PALABRA EXPLICAMOS AHORA?', kind='end'),
  ],
 },
 'pt': {
  'p02': [
   slide('NEM TODA EVIDÊNCIA TEM O MESMO PESO', 'Uma escada comum, de baixo para cima.', kind='cover'),
   slide('CÉLULAS EM PLACA, DEPOIS UM ANIMAL', 'Mostram que um efeito é possível. De 76 estudos em animais muito citados, 28 (37%) foram confirmados em ensaios randomizados em humanos.', 'OS DEGRAUS DE BAIXO', HR_PT, visual=ladder(4, 5)),
   slide('UM CASO, DEPOIS GRUPOS', 'Um relato de caso descreve uma ou poucas pessoas. Estudos de coorte e de caso-controle comparam grupos, mas os grupos podem diferir em coisas que ninguém mediu.', 'OS DEGRAUS DO MEIO', visual=ladder(2, 3)),
   slide('UM ENSAIO, DEPOIS UMA REVISÃO', 'Um ensaio randomizado distribui as pessoas ao acaso. Uma revisão sistemática reúne os ensaios. Oxford coloca revisões sistemáticas de ensaios randomizados no Nível 1 para perguntas sobre tratamento.', 'OS DEGRAUS DE CIMA', OX, visual=ladder(0, 1)),
   slide('PODE. LIGADO A. EM CAMUNDONGOS.', '"Pode" significa possível, não demonstrado. "Ligado a" significa visto junto, não que causa. "Em camundongos" significa ainda não testado em pessoas.', 'LEIA AS PALAVRAS DA MANCHETE'),
   slide('UM GUIA, NÃO UM VEREDITO', 'A própria página de Oxford diz que as hierarquias de evidência foram "usadas de forma um tanto inflexível, e criticadas, por décadas".', 'UMA RESSALVA', OX),
   slide('SALVE PARA A PRÓXIMA MANCHETE', kind='end'),
  ],
  'p04': [
   slide('98 POR CENTO PURO. 98 POR CENTO DE QUÊ?', 'Três perguntas para qualquer certificado de análise.', kind='cover'),
   slide('É UMA FATIA DE UM SINAL', 'A pureza por HPLC é a porcentagem do peptídeo solicitado em relação ao total de material que absorve em 220 nm.', 'PUREZA COMPARA SINAIS', BACHEM),
   slide('PESO BRUTO VS. LÍQUIDO', 'O peso bruto inclui o peptídeo, contraíons e água aderida. O conteúdo líquido é a fração que é peptídeo. Apenas um exemplo: 80 mg em 100 mg de pó são 80%.', 'O FRASCO TEM MAIS QUE PEPTÍDEO', BACHEM, visual={'kind': 'ratio', 'peptide': 80}),
   slide('QUAL LOTE?', 'O certificado traz um número de lote. Confira se é o mesmo do que está na sua frente.', 'PERGUNTA 1', BACHEM),
   slide('QUAIS TESTES?', 'O certificado de um peptídeo pode listar espectrometria de massas, pureza por HPLC e um valor de ensaio. Veja quais aparecem.', 'PERGUNTA 2', BACHEM),
   slide('O QUE FICA DE FORA?', 'Um número de pureza não diz quanto do pó é peptídeo.', 'PERGUNTA 3'),
   slide('SALVE ESTA LISTA', kind='end'),
  ],
  'p05': [
   slide('20 UNIDADES SÃO 0,2 mL. VEJA POR QUÊ.', 'Como ler a escala.', kind='cover'),
   slide('100 UNIDADES EM 1 mL', 'U-100 significa 100 unidades por mililitro.', 'O QUE É U-100', 'Bula de insulina no DailyMed: "100 units/mL (U-100)"', visual=scale(100)),
   slide('DE UNIDADES PARA mL', '10 unidades são 0,1 mL. 20 unidades são 0,2 mL. 50 unidades são 0,5 mL.', 'DIVIDA POR 100', visual=scale(10, 20, 50)),
   slide('UM SÓ VOLUME', '50 unidades e 0,5 mL são a mesma marca na escala.', 'DOIS RÓTULOS', visual=scale(50)),
   slide('SALVE A ESCALA', kind='end'),
  ],
  'p08': [
   slide('SE VOCÊ NÃO LÊ O RÓTULO, NÃO FAZ A CONTA', 'Seis palavras, em linguagem simples.', kind='cover'),
   slide('LIOFILIZADO', 'Seco por congelamento. A água é retirada do material congelado por sublimação.', 'PALAVRA 1', 'PMC10383798, liofilização de produtos farmacêuticos'),
   slide('DILUENTE', 'O líquido usado para diluir ou dissolver um medicamento. Uma bula diz que ele é indicado apenas para diluir ou dissolver medicamentos.', 'PALAVRA 2', 'DailyMed, bula da água bacteriostática'),
   slide('BACTERIOSTÁTICO', 'Água estéril com um conservante adicionado. Uma bula chama isso de conservante bacteriostático.', 'PALAVRA 3', 'DailyMed, bula da água bacteriostática'),
   slide('RECONSTITUIR', 'Diluir ou dissolver em líquido um medicamento seco. Uma bula escreve "reconstituído (diluído ou dissolvido)".', 'PALAVRA 4', 'DailyMed, bula da água bacteriostática'),
   slide('CONCENTRAÇÃO', 'Quantidade por volume. 5 mg em 2 mL são 2,5 mg/mL.', 'PALAVRA 5'),
   slide('UNIDADES', 'Numa escala U-100, 100 unidades equivalem a 1 mL.', 'PALAVRA 6', 'Bula de insulina no DailyMed'),
   slide('QUAL PALAVRA EXPLICAMOS AGORA?', kind='end'),
  ],
 },
}

TAIL_ES = " Calculadora gratis en buddypept.com, sin pagos, para siempre. Contenido educativo, solo para fines de investigación. No es consejo médico. #peptidecalculator #selfcare #wellness #fitness"
TAIL_PT = " Calculadora grátis em buddypept.com, sem paywall, para sempre. Conteúdo educativo, apenas para fins de pesquisa. Não é orientação médica. #peptidecalculator #selfcare #wellness #fitness"

CAPTIONS = {
 'es': {
  'p01': "Un estudio en ratones es una pregunta, no una respuesta. Investigadores siguieron 76 estudios en animales muy citados, de revistas líderes. Los 76 reportaron un resultado positivo. Al revisar en personas, 28 (37%) se confirmaron en ensayos aleatorizados en humanos, 14 (18%) fueron contradichos y 34 (45%) no se habían probado en personas. Los estudios que probaron más de una cantidad tuvieron más probabilidad de repetirse. Los autores recomiendan cautela al pasar hallazgos de animales a personas. Fuente: Hackam y Redelmeier, JAMA, 2006.",
  'p02': "No toda la evidencia pesa igual. Desliza para ver una escalera común: células en placa, un estudio en animales, un reporte de caso, grupos de personas, un ensayo aleatorizado, una revisión sistemática. De 76 estudios en animales muy citados, 28 (37%) se confirmaron en ensayos aleatorizados en humanos (Hackam y Redelmeier, JAMA, 2006). Oxford pone las revisiones sistemáticas de ensayos aleatorizados en el Nivel 1 para preguntas de tratamiento, y su propia página dice que las jerarquías de evidencia se han usado con cierta rigidez. Guarda esto para el próximo titular.",
  'p03': "Antes de creerlo, revisa tres lugares. PubMed es el índice de estudios publicados de la Biblioteca Nacional de Medicina de Estados Unidos. ClinicalTrials.gov muestra los estudios registrados. DailyMed reúne las etiquetas oficiales presentadas ante la FDA para productos aprobados. Si una afirmación no aparece en ninguno de los tres, pregunta de dónde salió.",
  'p04': "98 por ciento puro. ¿98 por ciento de qué? La pureza por HPLC es el porcentaje del péptido solicitado respecto al total de material que absorbe a 220 nm. El contenido neto de péptido es la fracción de péptido en un polvo que también tiene contraiones y agua adherida (Bachem FAQ). Tres preguntas para cualquier certificado de análisis: qué lote, qué pruebas y qué deja fuera el número. Guarda esta lista.",
  'p05': "20 unidades son 0.2 mL. U-100 significa 100 unidades por mililitro, así que divide entre 100: 10 unidades son 0.1 mL, 20 unidades son 0.2 mL, 50 unidades son 0.5 mL. Unidades y mililitros son dos etiquetas para el mismo volumen. La concentración viene de una etiqueta de insulina en DailyMed: 100 units/mL (U-100). Guarda la escala.",
  'p06': "La vida media es un reloj, no una cuenta regresiva. Es el tiempo en que una concentración baja a la mitad: después de una vida media queda la mitad, después de dos, un cuarto, después de tres, un octavo. Describe qué tan rápido baja un nivel. No es un horario para nadie. Las preguntas sobre los tiempos son para un profesional clínico. Fuente: StatPearls, Elimination Half-Life of Drugs, 2025.",
  'p07': "Una calculadora hace la aritmética. No puede decidir nada por ti. Polvo y líquido dan una concentración. Una cantidad objetivo da un volumen. Eso es todo: matemáticas. Lo que significan los números le corresponde a un profesional de la salud. Las matemáticas no mienten.",
  'p08': "Si no puedes leer la etiqueta, no puedes hacer la cuenta. Seis palabras en lenguaje claro: liofilizado, diluyente, bacteriostático, reconstituir, concentración, unidades. La redacción de las etiquetas viene de DailyMed. La definición de liofilización viene de una revisión en PubMed Central. ¿Qué palabra explicamos ahora?",
 },
 'pt': {
  'p01': "Um estudo em camundongos é uma pergunta, não uma resposta. Pesquisadores acompanharam 76 estudos em animais muito citados, de revistas importantes. Todos os 76 relataram um resultado positivo. Verificados em pessoas, 28 (37%) foram confirmados em ensaios randomizados em humanos, 14 (18%) foram contrariados e 34 (45%) não tinham sido testados em pessoas. Os estudos que testaram mais de uma quantidade tiveram mais chance de se repetir. Os autores recomendam cautela ao levar achados de animais para pessoas. Fonte: Hackam e Redelmeier, JAMA, 2006.",
  'p02': "Nem toda evidência tem o mesmo peso. Arraste para ver uma escada comum: células em placa, um estudo em animais, um relato de caso, grupos de pessoas, um ensaio randomizado, uma revisão sistemática. De 76 estudos em animais muito citados, 28 (37%) foram confirmados em ensaios randomizados em humanos (Hackam e Redelmeier, JAMA, 2006). Oxford coloca revisões sistemáticas de ensaios randomizados no Nível 1 para perguntas sobre tratamento, e a própria página diz que as hierarquias de evidência foram usadas de forma um tanto inflexível. Salve para a próxima manchete.",
  'p03': "Antes de acreditar, confira três lugares. O PubMed é o índice de estudos publicados da Biblioteca Nacional de Medicina dos Estados Unidos. O ClinicalTrials.gov lista os estudos registrados. O DailyMed reúne as bulas oficiais enviadas à FDA para produtos aprovados. Se uma afirmação não aparece em nenhum dos três, pergunte de onde ela veio.",
  'p04': "98 por cento puro. 98 por cento de quê? A pureza por HPLC é a porcentagem do peptídeo solicitado em relação ao total de material que absorve em 220 nm. O conteúdo líquido de peptídeo é a fração de peptídeo num pó que também tem contraíons e água aderida (Bachem FAQ). Três perguntas para qualquer certificado de análise: qual lote, quais testes e o que o número deixa de fora. Salve esta lista.",
  'p05': "20 unidades são 0,2 mL. U-100 significa 100 unidades por mililitro, então divida por 100: 10 unidades são 0,1 mL, 20 unidades são 0,2 mL, 50 unidades são 0,5 mL. Unidades e mililitros são dois rótulos para o mesmo volume. A concentração vem de uma bula de insulina no DailyMed: 100 units/mL (U-100). Salve a escala.",
  'p06': "A meia-vida é um relógio, não uma contagem regressiva. É o tempo para uma concentração cair pela metade: depois de uma meia-vida resta a metade, depois de duas, um quarto, depois de três, um oitavo. Ela descreve a velocidade com que um nível cai. Não é um cronograma para ninguém. Perguntas sobre horários são para um profissional de saúde. Fonte: StatPearls, Elimination Half-Life of Drugs, 2025.",
  'p07': "Uma calculadora faz a aritmética. Ela não pode decidir nada por você. Pó e líquido dão uma concentração. Uma quantidade desejada dá um volume. É só isso: matemática. O que os números significam cabe a um profissional de saúde. A matemática não mente.",
  'p08': "Se você não lê o rótulo, não faz a conta. Seis palavras em linguagem simples: liofilizado, diluente, bacteriostático, reconstituir, concentração, unidades. A redação das bulas vem do DailyMed. A definição de liofilização vem de uma revisão no PubMed Central. Qual palavra explicamos agora?",
 },
}
