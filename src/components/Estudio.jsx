function Pendiente({ children, oscuro = false }) {
  return (
    <span className={`dato-pendiente${oscuro ? ' dato-pendiente--oscuro' : ''}`}>
      {children}
    </span>
  );
}

export default function Estudio({ textoReescrito }) {
  return (
    <section id="estudio" className="seccion seccion--clara">
      <div className="contenedor estudio__grid">
        <div>
          <p className="eyebrow">El estudio</p>
          <h2 className="titulo-seccion" style={{ marginBottom: 26 }}>
            No hacemos de todo. Hacemos tres cosas.
          </h2>

          {textoReescrito ? (
            <div className="estudio__texto">
              <p>
                Somos un estudio jurídico de Mendoza. Trabajamos tres cosas:{' '}
                <strong>estafas bancarias y digitales</strong>,{' '}
                <strong>accidentes de tránsito</strong> y{' '}
                <strong>conflictos con aseguradoras</strong>.
              </p>
              <p>
                No hacemos de todo. Hacemos esto, y por eso sabemos en la primera
                conversación si tenés caso o no.{' '}
                <strong>Si no lo tenés, te lo decimos ahí mismo.</strong>
              </p>
              <p>
                La mayoría de las personas que nos consulta llega con algo que pasó
                hace poco y con la sensación de que no hay nada que hacer. Casi
                siempre hay algo que hacer, y casi siempre hay un plazo. Por eso la
                primera consulta es <Pendiente>[gratuita / de $X]</Pendiente> y
                respondemos en <Pendiente>[X horas hábiles]</Pendiente>.
              </p>
              <p>
                <Pendiente>[Desde 20XX]</Pendiente> acompañamos a{' '}
                <Pendiente>[N]</Pendiente> personas en Mendoza. Podés escribirnos por
                WhatsApp y contarnos qué te pasó, sin vueltas.
              </p>
              <p className="nota-interna" style={{ marginTop: 6 }}>
                Los datos entre corchetes los aporta el estudio — no se inventan.
              </p>
            </div>
          ) : (
            <div className="estudio__texto">
              <p>
                Somos un Estudio Jurídico comprometido con brindar asesoramiento
                legal estratégico, personalizado y eficiente. Nuestra labor se basa
                en la excelencia profesional, la ética y la búsqueda constante de
                soluciones que protejan los intereses de nuestros clientes.
              </p>
              <p>
                Entendemos que cada situación jurídica es única, por lo que
                ofrecemos un acompañamiento cercano y una atención integral,
                combinando conocimiento técnico, análisis estratégico y una visión
                práctica orientada a resultados.
              </p>
              <p>
                Asistimos a particulares, empresas y organizaciones en diversas
                áreas del derecho, brindando respuestas claras, confiables y
                oportunas.
              </p>
              <p className="nota-interna" style={{ marginTop: 6 }}>
                Versión comparativa — texto original del cliente.
              </p>
            </div>
          )}
        </div>

        <div className="estudio__fotos">
          <div className="placeholder-foto estudio__foto-grande">
            <span>
              foto propia · oficina real
              <br />
              sesión pendiente — no se usan fotos de banco
            </span>
          </div>
          <div className="estudio__fotos-chicas">
            <div className="placeholder-foto estudio__foto-chica">retrato del equipo</div>
            <div className="placeholder-foto estudio__foto-chica">detalle de trabajo real</div>
          </div>
        </div>
      </div>
    </section>
  );
}
