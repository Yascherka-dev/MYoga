import { Html, Head, Body, Container, Section, Heading, Text } from '@react-email/components'

interface BookingCancellationProps {
  clientName: string
  courseName: string
  date: string
  studioName: string
  refunded: boolean
}

export default function BookingCancellation({ clientName, courseName, date, studioName, refunded }: BookingCancellationProps) {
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
            <Heading style={{ color: '#6B1B2A', fontSize: '20px', fontWeight: 400 }}>Annulation confirmée</Heading>
            <Text style={{ color: '#2C1810' }}>Bonjour {clientName},</Text>
            <Text style={{ color: '#2C1810' }}>
              Votre réservation pour <strong>{courseName}</strong> du {date} a bien été annulée.
            </Text>
            {refunded && (
              <Text style={{ color: '#2C1810' }}>
                Le remboursement a été initié et apparaîtra sur votre compte sous 5 à 10 jours ouvrés.
              </Text>
            )}
          </Section>
          <Section style={{ backgroundColor: '#4A0F1C', padding: '16px', textAlign: 'center' }}>
            <Text style={{ color: '#8B7355', fontSize: '12px', margin: 0 }}>© {new Date().getFullYear()} {studioName}</Text>
          </Section>
        </Container>
      </Body>
    </Html>
  )
}
