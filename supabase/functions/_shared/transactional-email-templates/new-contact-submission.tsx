/// <reference types="npm:@types/react@18.3.1" />
import * as React from 'npm:react@18.3.1'
import {
  Body, Container, Head, Heading, Hr, Html, Preview, Section, Text,
} from 'npm:@react-email/components@0.0.22'
import type { TemplateEntry } from './registry.ts'

const SITE_NAME = 'revenhaus'

interface NewContactSubmissionProps {
  firstName?: string
  lastName?: string
  email?: string
  company?: string
  message?: string
}

const NewContactSubmissionEmail = ({
  firstName,
  lastName,
  email,
  company,
  message,
}: NewContactSubmissionProps) => {
  const fullName = [firstName, lastName].filter(Boolean).join(' ') || 'someone'
  return (
    <Html lang="en" dir="ltr">
      <Head />
      <Preview>New contact form submission from {fullName}</Preview>
      <Body style={main}>
        <Container style={container}>
          <Heading style={h1}>new contact submission</Heading>
          <Text style={text}>
            You have a new inquiry from the {SITE_NAME} website.
          </Text>
          <Hr style={hr} />
          <Section>
            <Row label="name" value={fullName} />
            <Row label="email" value={email || '—'} />
            <Row label="company" value={company || '—'} />
          </Section>
          <Hr style={hr} />
          <Text style={labelStyle}>message</Text>
          <Text style={messageBox}>{message || '—'}</Text>
        </Container>
      </Body>
    </Html>
  )
}

const Row = ({ label, value }: { label: string; value: string }) => (
  <Section style={{ marginBottom: '12px' }}>
    <Text style={labelStyle}>{label}</Text>
    <Text style={valueStyle}>{value}</Text>
  </Section>
)

export const template = {
  component: NewContactSubmissionEmail,
  subject: (data: Record<string, any>) => {
    const name = [data.firstName, data.lastName].filter(Boolean).join(' ') || 'website visitor'
    return `New contact submission — ${name}`
  },
  displayName: 'New contact submission',
  previewData: {
    firstName: 'Jane',
    lastName: 'Doe',
    email: 'jane@example.com',
    company: 'Acme Co',
    message: 'Interested in working together on a paid media campaign.',
  },
} satisfies TemplateEntry

const main = { backgroundColor: '#ffffff', fontFamily: 'Arial, sans-serif' }
const container = { padding: '24px 28px', maxWidth: '560px' }
const h1 = { fontSize: '22px', fontWeight: 'bold', color: '#000000', margin: '0 0 16px', textTransform: 'lowercase' as const }
const text = { fontSize: '14px', color: '#55575d', lineHeight: '1.5', margin: '0 0 16px' }
const hr = { borderColor: '#e6e6e6', margin: '20px 0' }
const labelStyle = { fontSize: '11px', color: '#999999', textTransform: 'uppercase' as const, letterSpacing: '0.08em', margin: '0 0 4px' }
const valueStyle = { fontSize: '15px', color: '#000000', margin: '0' }
const messageBox = { fontSize: '15px', color: '#000000', lineHeight: '1.6', whiteSpace: 'pre-wrap' as const, margin: '0', padding: '12px 14px', backgroundColor: '#f7f7f7', borderRadius: '6px' }
