import { Html, Head, Body, Container, Section, Heading, Text, Hr } from '@react-email/components'

interface BookingConfirmationProps {
  clientName: string
  courseName: string
  date: string
  location: string
  studioName: string
}

export default function BookingConfirmation({
  clientName,
  courseName,
  date,
  location,
  studioName,
}: BookingConfirmationProps) {
  return (
    <Html>
      <Head />
      <Body style={{ backgroundColor: '#FAF7F2', fontFamily: 'Georgia, serif' }}>
        <Container style={{ maxWidth: '560px', margin: '40px auto', backgroundColor: '#F5F0E8', border: '1px solid #E8DDD0' }}>
          <Section style={{ backgroundColor: '#4A0F1C', padding: '24px', textAlign: 'center' }}>
            <Heading style={{ color: '#C9A96E', fontSize: '24px', fontWeight: 300, letterSpacing: '4px', margin: 0 }}>
              {studioName.toUpperCase()}
            </Heading>
          </Section>

          <Section style={{ padding: '32px' }}>
            <Heading style={{ color: '#6B1B2A', fontSize: '20px', fontWeight: 400 }}>
              Réservation confirmée
            </Heading>
            <Text style={{ color: '#2C1810' }}>Bonjour {clientName},</Text>
            <Text style={{ color: '#2C1810' }}>
              Votre réservation pour le cours <strong>{courseName}</strong> est confirmée.
            </Text>

            <Section style={{ backgroundColor: '#FAF7F2', border: '1px solid #E8DDD0', padding: '16px', margin: '16px 0' }}>
              <Text style={{ margin: '4px 0', color: '#8B7355', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '2px' }}>
                Date &amp; heure
              </Text>
              <Text style={{ margin: '4px 0', color: '#2C1810', fontWeight: 500 }}>{date}</Text>
              <Hr style={{ borderColor: '#E8DDD0', margin: '12px 0' }} />
              <Text style={{ margin: '4px 0', color: '#8B7355', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '2px' }}>
                Lieu
              </Text>
              <Text style={{ margin: '4px 0', color: '#2C1810', fontWeight: 500 }}>{location}</Text>
            </Section>

            <Text style={{ color: '#8B7355', fontSize: '14px' }}>
              Nous avons hâte de vous accueillir. En cas de besoin, contactez-nous à {process.env.NEXT_PUBLIC_STUDIO_EMAIL}.
            </Text>
          </Section>

          <Section style={{ backgroundColor: '#4A0F1C', padding: '16px', textAlign: 'center' }}>
            <Text style={{ color: '#8B7355', fontSize: '12px', margin: 0 }}>
              © {new Date().getFullYear()} {studioName}
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  )
}
