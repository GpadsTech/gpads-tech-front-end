import Header from "./Header";
import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import styles from "./ComoCriarEstacao.module.css";

const REPOSITORIO = "https://github.com/CarlosTouca/estacaoMeterologica";
const RAW = "https://raw.githubusercontent.com/CarlosTouca/estacaoMeterologica";

// Imagens vinculadas aos commits e caminhos usados pelo README do repositório.
const imagens = {
  esquematico: `${RAW}/6e090c3addf5966e94d728323f0344f15b0dcd24/img/esquematico_organizado_v2.png`,
  pinagem: `${RAW}/435a500b69bacd23df8b9db047c62a8f28f74e0f/PINAGEM%20ESP%2032.png`,
  baterias: `${RAW}/33c26419561a7d041c30b115eba600eff1b06110/Bateria%20e%20StepUP.png`,
  bme680: `${RAW}/f3bb301dc5b21527d462e4f3b7fc6aa927526879/BME680.png`,
  scd40: `${RAW}/7235ee98b3dd74fedf7992b969f1d134b0d32eb8/SCD-40.png`,
  uv: `${RAW}/7235ee98b3dd74fedf7992b969f1d134b0d32eb8/UVM30A.png`,
  bh1750: `${RAW}/7235ee98b3dd74fedf7992b969f1d134b0d32eb8/bh1750.png`,
  rtc: `${RAW}/7235ee98b3dd74fedf7992b969f1d134b0d32eb8/RTC.png`,
  anemometro: `${RAW}/8280a85e6a80e4845647e1e38d7d19b068c88725/img/anemometro_estilo_tinkercad.png`,
  tripé: `${RAW}/c9480429da74028363562c9c3bc3497f5529a0ad/img/Trip%C3%A9.jpeg`,
  estacao: `${RAW}/7422b6f412d200abbdc28c34b7d2e18d9ec1ede4/img/FOTO%20ORTO%20ESTA%C3%87%C3%83O.jpeg`,
};

const variaveis = [
  ["Temperatura", "Monitoramento da temperatura ambiente."],
  ["Umidade", "Medição da umidade relativa do ar."],
  ["CO₂", "Monitoramento da concentração de dióxido de carbono."],
  ["Luminosidade", "Medição da intensidade luminosa."],
  ["Índice UV", "Monitoramento da radiação ultravioleta."],
  ["Pressão atmosférica", "Medição da pressão do ar."],
  ["Velocidade do vento", "Monitoramento por meio do anemômetro."],
  ["Precipitação", "Medição do volume de chuva pelo pluviômetro."],
];

const componentes = [
  {
    nome: "ESP32",
    grupo: "Unidade central",
    descricao:
      "Microcontrolador indicado como responsável pela aquisição, pelo processamento e pela comunicação dos dados.",
  },
  {
    nome: "BME680",
    grupo: "Sensor ambiental",
    descricao:
      "Mede temperatura, umidade, pressão e resistência de gás. A documentação ressalta que ele não é um medidor direto e seletivo de CO₂.",
    imagem: imagens.bme680,
    alt: "Imagem do módulo BME680 publicada no repositório",
  },
  {
    nome: "SCD40",
    grupo: "Sensor de CO₂",
    descricao:
      "Módulo indicado para medir a concentração de dióxido de carbono, com comunicação I²C.",
    imagem: imagens.scd40,
    alt: "Imagem do módulo SCD40 publicada no repositório",
  },
  {
    nome: "BH1750",
    grupo: "Sensor de iluminância",
    descricao:
      "Mede iluminância, normalmente expressa em lux. A documentação diferencia essa grandeza do uso genérico do termo luminosidade.",
    imagem: imagens.bh1750,
    alt: "Imagem do módulo BH1750 publicada no repositório",
  },
  {
    nome: "UVM-30A",
    grupo: "Sensor relacionado à radiação UV",
    descricao:
      "Fornece um sinal relacionado à radiação ultravioleta. A interpretação depende da versão do sensor e de sua documentação.",
    imagem: imagens.uv,
    alt: "Imagem do sensor UVM-30A publicada no repositório",
  },
  {
    nome: "DS1307",
    grupo: "Módulo RTC",
    descricao:
      "Realiza o controle de data e horário para associar as medições aos respectivos momentos de coleta.",
    imagem: imagens.rtc,
    alt: "Imagem do módulo RTC DS1307 publicada no repositório",
  },
  {
    nome: "INA219",
    grupo: "Monitoramento elétrico",
    descricao:
      "Acompanha tensão e corrente do sistema. O documento o identifica como módulo auxiliar, não como sensor meteorológico.",
  },
  {
    nome: "MicroSD",
    grupo: "Armazenamento local",
    descricao:
      "Módulo indicado para registro local dos dados. A interface SPI é presumida no documento de componentes e o mapeamento dos sinais está pendente.",
  },
  {
    nome: "Anemômetro",
    grupo: "Medição do vento",
    descricao:
      "Utilizado para medir a velocidade do vento. O modelo e a interface ainda não estão especificados na documentação de componentes.",
    imagem: imagens.anemometro,
    alt: "Ilustração do anemômetro publicada no repositório",
  },
  {
    nome: "Pluviômetro",
    grupo: "Medição da precipitação",
    descricao:
      "Mede a precipitação por meio de pulsos elétricos do mecanismo de medição. O modelo e a interface ainda não estão especificados.",
  },
];

function FiguraRepositorio({ src, alt, legenda, classe }) {
  return (
    <figure className={`${styles.figura} ${classe || ""}`}>
      <a
        href={src}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Abrir imagem: ${alt}`}
      >
        <img src={src} alt={alt} loading="lazy" />
      </a>
      <figcaption>{legenda}</figcaption>
    </figure>
  );
}

function ComoCriarEstacao() {
  return (
    <main className={styles.pagina}>
      <div className={styles.mainContent}>
        <Link to="/" className={styles.voltar}>
          	<svg
            	viewBox="0 0 24 24"
            	fill="none"
            	stroke="currentColor"
            	strokeWidth="2.5"
	            strokeLinecap="round"
    	        strokeLinejoin="round"
        	>
            	<line x1="19" y1="12" x2="5" y2="12" />
	            <polyline points="12 19 5 12 12 5" />
    	    </svg>
			Voltar ao Mapa
        </Link>

        <div className={styles.container}>
          <header className={styles.hero}>
            <p className={styles.identificacao}>
              PROJETO DESENVOLVIDO PELO GRUPO GPADS
            </p>
            <h1>Como criar uma estação meteorológica</h1>
            <p className={styles.resumoHero}>
              Conheça a estrutura, os módulos e o funcionamento descritos na
              documentação pública da estação meteorológica de baixo custo.
            </p>
            <div className={styles.avisoHomologacao} role="status">
              <span className={styles.seloHomologacao}>
                Conteúdo em homologação
              </span>
              <p>
                Esta página é uma síntese preliminar do material disponível no
                repositório. Não é um procedimento completo de montagem,
                ligação, programação ou calibração. A publicação depende da
                revisão técnica da equipe de Hardware.
              </p>
            </div>
            <a
              className={styles.linkRepositorio}
              href={REPOSITORIO}
              target="_blank"
              rel="noopener noreferrer"
            >
              Consultar repositório de Hardware/Firmware{" "}
              <span aria-hidden="true">↗</span>
            </a>
          </header>
          <nav className={styles.sumario} aria-label="Navegação da página">
            <a href="#visao-geral">Visão geral</a>
            <a href="#funcionamento">Funcionamento</a>
            <a href="#componentes">Componentes</a>
            <a href="#alimentacao">Alimentação</a>
            <a href="#conexoes">Pinagem</a>
            <a href="#estrutura">Estrutura mecânica</a>
            <a href="#pendencias">Instalação e pendências</a>
          </nav>
          <section className={styles.secao} id="visao-geral">
            <div className={styles.tituloSecao}>
              <span>01</span>
              <div>
                <h2>Visão geral do projeto</h2>
                <p>Estação meteorológica de baixo custo</p>
              </div>
            </div>
            <p>
              O projeto do Grupo GPADS apresenta o desenvolvimento e a
              instalação de estações meteorológicas de baixo custo para
              acompanhar condições climáticas. A documentação relaciona a
              iniciativa ao estudo das características do Agreste e do Sertão
              pernambucano e cita cidades como Jataúba, Serra Talhada e Caruaru.
            </p>
            <p>
              A proposta descrita no repositório é coletar informações
              meteorológicas localmente por meio de sensores eletrônicos. O
              material também aponta a utilidade desses dados para pesquisas,
              estudos climáticos, população, agricultores e outros setores que
              dependem das condições meteorológicas.
            </p>
            <FiguraRepositorio
              src={imagens.estacao}
              alt="Fotografia ortogonal da estrutura da estação publicada no repositório"
              legenda="Fotografia ortogonal da estrutura da estação. Imagem do repositório do projeto."
              classe={styles.figuraDestaque}
            />
          </section>
          <section className={styles.secao} id="funcionamento">
            <div className={styles.tituloSecao}>
              <span>02</span>
              <div>
                <h2>Funcionamento do sistema</h2>
                <p>Coleta, processamento e visualização</p>
              </div>
            </div>
            <p>
              De acordo com o README, a estação utiliza um microcontrolador
              ESP32 para processar os dados coletados pelos sensores e enviá-los
              a um dashboard, onde as informações podem ser visualizadas e
              acompanhadas.
            </p>
            <div className={styles.gradeVariaveis}>
              {variaveis.map(([nome, descricao]) => (
                <article className={styles.cartaoVariavel} key={nome}>
                  <h3>{nome}</h3>
                  <p>{descricao}</p>
                </article>
              ))}
            </div>
          </section>
          <section className={styles.secao} id="componentes">
            <div className={styles.tituloSecao}>
              <span>03</span>
              <div>
                <h2>Componentes e módulos</h2>
                <p>Relação descrita na documentação pública</p>
              </div>
            </div>
            <p>
              A documentação apresenta os módulos abaixo e as funções atribuídas
              a cada um. Para alguns itens, o próprio repositório informa que o
              modelo, a interface ou determinados parâmetros ainda precisam de
              confirmação.
            </p>
            <div className={styles.gradeComponentes}>
              {componentes.map((componente) => (
                <article
                  className={styles.cartaoComponente}
                  key={componente.nome}
                >
                  {componente.imagem && (
                    <div className={styles.imagemComponente}>
                      <img
                        src={componente.imagem}
                        alt={componente.alt}
                        loading="lazy"
                      />
                    </div>
                  )}
                  <div className={styles.conteudoComponente}>
                    <span className={styles.grupoComponente}>
                      {componente.grupo}
                    </span>
                    <h3>{componente.nome}</h3>
                    <p>{componente.descricao}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
          <section className={styles.secao} id="alimentacao">
            <div className={styles.tituloSecao}>
              <span>04</span>
              <div>
                <h2>Sistema de alimentação</h2>
                <p>Descrição registrada no README</p>
              </div>
            </div>
            <p>
              O README descreve um banco composto por três baterias 18650, cada
              uma com capacidade indicada de 2.200 mAh e tensão nominal de 3,7
              V. O conjunto é descrito como ligado em paralelo e recarregado por
              um painel solar. Um conversor elevador Step-Up DC/DC é indicado
              para elevar a tensão do banco para 5 V, utilizada na alimentação
              do ESP32.
            </p>
            <FiguraRepositorio
              src={imagens.baterias}
              alt="Diagrama do banco de baterias 18650 e do conversor Step-Up publicado no repositório"
              legenda="Imagem do banco de baterias e do conversor Step-Up publicada no repositório."
            />
            <div className={styles.notaTecnica}>
              <strong>Nota de homologação</strong>
              <p>
                Este trecho apenas reproduz a descrição do repositório. Não
                apresenta instruções de montagem ou ligação do conjunto de
                alimentação.
              </p>
            </div>
          </section>
          <section className={styles.secao} id="conexoes">
            <div className={styles.tituloSecao}>
              <span>05</span>
              <div>
                <h2>Pinagem e conexões registradas</h2>
                <p>Resumo da tabela publicada no README</p>
              </div>
            </div>
            <p>
              O README agrupa as conexões em barramento I²C, compartilhado por
              módulos que utilizam SDA e SCL, e conexões individuais para
              módulos com sinais próprios. A tabela abaixo reproduz as
              associações registradas no documento.
            </p>
            <FiguraRepositorio
              src={imagens.esquematico}
              alt="Esquemático eletrônico da estação meteorológica publicado no repositório"
              legenda="Esquemático eletrônico disponibilizado no repositório. A imagem é apresentada como referência documental, não como instrução de ligação validada."
            />
            <div className={styles.avisoTecnico}>
              <strong>Divergência de identificação a confirmar</strong>
              <p>
                O esquemático identifica o sensor de CO₂ como SCD41, enquanto o
                README e o documento componentes.md identificam o módulo como
                SCD40. A documentação consultada não resolve essa diferença; o
                modelo efetivamente utilizado precisa ser confirmado pela equipe
                de Hardware.
              </p>
            </div>
            <div className={styles.tabelaRolagem}>
              <table>
                <thead>
                  <tr>
                    <th>Componente</th>
                    <th>Pinos do ESP32 registrados</th>
                    <th>Função indicada</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>BME680</td>
                    <td>GPIO 22 e GPIO 23</td>
                    <td>Comunicação I²C</td>
                  </tr>
                  <tr>
                    <td>INA219</td>
                    <td>GPIO 22 e GPIO 23</td>
                    <td>Comunicação I²C</td>
                  </tr>
                  <tr>
                    <td>SCD40</td>
                    <td>GPIO 22 e GPIO 23</td>
                    <td>Comunicação I²C</td>
                  </tr>
                  <tr>
                    <td>DS1307</td>
                    <td>GPIO 22 e GPIO 23</td>
                    <td>Comunicação I²C</td>
                  </tr>
                  <tr>
                    <td>BH1750</td>
                    <td>GPIO 22 e GPIO 23</td>
                    <td>Comunicação I²C</td>
                  </tr>
                  <tr>
                    <td>MicroSD</td>
                    <td>D7, D2, D6 e D3</td>
                    <td>Comunicação e controle do cartão SD</td>
                  </tr>
                  <tr>
                    <td>UVM-30A</td>
                    <td>D1</td>
                    <td>Leitura do sinal de saída</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <FiguraRepositorio
              src={imagens.pinagem}
              alt="Diagrama de pinagem do ESP32 publicado no repositório"
              legenda="Diagrama de pinagem do ESP32 publicado no repositório."
            />
            <div className={styles.avisoTecnico}>
              <strong>Pinagem ainda sujeita à confirmação</strong>
              <ul>
                <li>
                  O documento componentes.md indica que o GPIO e a faixa
                  elétrica do UVM-30A precisam ser confirmados.
                </li>
                <li>
                  Para o MicroSD, a interface SPI é apresentada como presumida e
                  o mapeamento dos sinais está pendente.
                </li>
                <li>
                  O repositório recomenda confirmar os modelos e datasheets dos
                  componentes realmente montados antes de usar as informações em
                  cálculos ou manutenção.
                </li>
              </ul>
            </div>
          </section>
          <section className={styles.secao} id="estrutura">
            <div className={styles.tituloSecao}>
              <span>06</span>
              <div>
                <h2>Estrutura mecânica</h2>
                <p>Tripé de sustentação e estrutura da estação</p>
              </div>
            </div>
            <p>
              O README descreve o tripé como estrutura de sustentação destinada
              à fixação dos componentes e sensores usados nas medições
              ambientais. As peças nomeadas na documentação são:
            </p>
            <ul className={styles.listaPecas}>
              <li>Suporte Central Inferior</li>
              <li>Suporte Central Superior</li>
              <li>Anexos das Barras de Base</li>
              <li>Rosca Central</li>
              <li>Suporte de Cruzamento</li>
            </ul>
            <div className={styles.gradeImagensEstrutura}>
              <FiguraRepositorio
                src={imagens.tripe}
                alt="Fotografia do tripé de sustentação publicada no repositório"
                legenda="Fotografia do tripé de sustentação."
              />
              <FiguraRepositorio
                src={imagens.estacao}
                alt="Fotografia da estrutura da estação publicada no repositório"
                legenda="Fotografia da estrutura da estação."
              />
            </div>
          </section>
          <section className={styles.secao} id="pendencias">
            <div className={styles.tituloSecao}>
              <span>07</span>
              <div>
                <h2>Instalação, firmware e informações pendentes</h2>
                <p>O que ainda não está documentado</p>
              </div>
            </div>
            <div className={styles.avisoHomologacaoInterno}>
              <strong>
                O repositório ainda não apresenta um procedimento de instalação
                reproduzível.
              </strong>
              <p>
                O arquivo instalacao.md informa que o código-fonte do firmware
                não estava presente na raiz do repositório consultado e, por
                esse motivo, não define etapas de compilação ou gravação.
              </p>
            </div>
            <p>
              Quando o firmware for adicionado, o próprio documento lista as
              informações que deverão ser incluídas:
            </p>
            <ol className={styles.listaPendencias}>
              <li>Modelo exato da placa ESP32 e revisão.</li>
              <li>Versão do Arduino IDE ou PlatformIO.</li>
              <li>Versão do framework ou ESP32 Core.</li>
              <li>Bibliotecas necessárias e respectivas versões.</li>
              <li>Arquivo principal do projeto.</li>
              <li>
                Configurações de rede e dashboard, com arquivo de exemplo sem
                credenciais reais.
              </li>
              <li>Procedimento de compilação.</li>
              <li>Procedimento de gravação.</li>
              <li>Procedimento de validação após a inicialização.</li>
            </ol>
            <h3 className={styles.subtitulo}>Tratamento dos dados</h3>
            <p>
              A seção correspondente do README ainda contém uma indicação para
              adicionar informações sobre processamento, armazenamento,
              transmissão e visualização dos dados meteorológicos. Portanto,
              esses procedimentos não são descritos nesta página.
            </p>
            <div className={styles.notaTecnica}>
              <strong>Boas práticas citadas em instalacao.md</strong>
              <ul>
                <li>Não versionar senhas de Wi-Fi, tokens ou chaves de API.</li>
                <li>
                  Fornecer um arquivo config.example.h com valores fictícios e
                  instruções.
                </li>
                <li>
                  Registrar versões de bibliotecas para facilitar a reprodução.
                </li>
                <li>Manter logs de teste sem dados pessoais ou credenciais.</li>
              </ul>
            </div>
          </section>
          <footer className={styles.fontes}>
            <h2>Fonte e documentação do projeto</h2>
            <p>
              Esta síntese foi elaborada a partir dos documentos públicos do
              repositório do Grupo GPADS. Consulte os arquivos originais para
              acompanhar atualizações e validações.
            </p>
            <ul>
              <li>
                <a
                  href={`${REPOSITORIO}/blob/main/README.md`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  README.md — visão geral, componentes, pinagem e estrutura
                  mecânica
                </a>
              </li>
              <li>
                <a
                  href={`${REPOSITORIO}/blob/main/componentes.md`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  componentes.md — funções dos módulos e observações técnicas
                </a>
              </li>
              <li>
                <a
                  href={`${REPOSITORIO}/blob/main/instalacao.md`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  instalacao.md — estado da documentação de instalação
                </a>
              </li>
            </ul>
            <a
              className={styles.linkRepositorio}
              href={REPOSITORIO}
              target="_blank"
              rel="noopener noreferrer"
            >
              Abrir repositório no GitHub <span aria-hidden="true">↗</span>
            </a>
            <p className={styles.rodapeHomologacao}>
              Página preliminar. Conteúdo técnico e imagens sujeitos à validação
              da equipe de Hardware antes da publicação definitiva.
            </p>
          </footer>
        </div>
      </div>
    </main>
  );
}

export default ComoCriarEstacao;
