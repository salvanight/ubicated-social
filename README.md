# Ubicated™ Social — Red Verificada B2B / B2C

Perfiles corporativos y personales, preferencias de industria y contacto directo con otros usuarios B2B y B2C del ecosistema Ubicated™.

## Arquitectura del Ecosistema Ubicated™
- **App independiente:** lista para desplegarse en su propio proyecto Vercel y repositorio GitHub.
- **Consumo de créditos unificado:** consume `Gratis` vía `POST https://ubicated.com/api/v1/credits/consume` (`x-api-key: INTERNAL_API_KEY`).
- **Base de datos Tier 2 en AWS RDS:** plantilla lista en `infra/aws-rds.cloudformation.yaml`.
- **Waffle dinámico:** consume `GET https://ubicated.com/api/v1/apps?for=ubicated-social`.

## Herramientas complementarias recomendadas
- **SafeInver™ Vault** (https://safeinver.vercel.app/vault): Activa tu insignia de contraparte verificada KYB/Web3.
- **Ubicated™ CRM** (https://ubicated.com/tools/crm): Convierte conexiones de la red en oportunidades de negocio.
- **Ubicated™ OTC** (https://ubicated.com/tools/otc): Descubre lotes en tránsito y oportunidades de factoraje.
