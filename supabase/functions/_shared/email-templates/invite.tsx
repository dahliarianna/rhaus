/// <reference types="npm:@types/react@18.3.1" />

import * as React from 'npm:react@18.3.1'

import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Html,
  Link,
  Preview,
  Text,
} from 'npm:@react-email/components@0.0.22'

interface InviteEmailProps {
  siteName: string
  siteUrl: string
  confirmationUrl: string
}

export const InviteEmail = ({
  siteName,
  siteUrl,
  confirmationUrl,
}: InviteEmailProps) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>You've been invited to join {siteName}</Preview>
    <Body style={main}>
      <Container style={container}>
        <Heading style={h1}>You've been invited</Heading>
        <Text style={text}>
          You've been invited to join{' '}
          <Link href={siteUrl} style={link}>
            <strong>{siteName}</strong>
          </Link>
          . Click the button below to accept the invitation and create your
          account.
        </Text>
        <Button style={button} href={confirmationUrl}>
          Accept Invitation
        </Button>
        <Text style={footer}>
          If you weren't expecting this invitation, you can safely ignore this
          email.
        </Text>
      </Container>
    </Body>
  </Html>
)

export default InviteEmail

const main = { backgroundColor: '#ffffff', fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", margin: 0, padding: '40px 20px' }
const container = { maxWidth: '520px', margin: '0 auto', padding: '40px 32px', backgroundColor: '#ffffff', border: '2px solid #0a0a0a' }
const h1 = { fontSize: '28px', fontWeight: 800 as const, color: '#0a0a0a', margin: '0 0 24px', letterSpacing: '-0.02em', lineHeight: '1.15', textTransform: 'uppercase' as const }
const text = { fontSize: '15px', color: '#404040', lineHeight: '1.6', margin: '0 0 20px' }
const link = { color: '#e8651a', textDecoration: 'underline', fontWeight: 600 }
const button = { backgroundColor: '#0a0a0a', color: '#ffffff', fontSize: '13px', fontWeight: 700 as const, borderRadius: '4px', padding: '14px 28px', textDecoration: 'none', textTransform: 'uppercase' as const, letterSpacing: '0.08em', display: 'inline-block' }
const footer = { fontSize: '11px', color: '#737373', margin: '32px 0 0', borderTop: '1px solid #e5e5e5', paddingTop: '20px', letterSpacing: '0.02em' }
