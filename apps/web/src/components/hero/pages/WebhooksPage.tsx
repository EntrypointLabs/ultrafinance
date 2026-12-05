import type { Webhook } from '../../../content/dashboard'
import { classNames } from '../../../lib/classNames'
import { PageActionButton, PageHeader, PrimaryWithSecondary, StatusDot, TableRow } from './DashboardBuildingBlocks'

const WEBHOOK_COLUMNS = '1.7fr 1.1fr .7fr .8fr .7fr 60px'

// WebhooksPageProps are the endpoints and the handler that retries a failing one.
interface WebhooksPageProps {
  webhooks: Webhook[]
  onRetry: (webhookIndex: number) => void
}

// WebhooksPage mirrors the console's Webhooks: the endpoints table with delivery health.
export function WebhooksPage({ webhooks, onRetry }: WebhooksPageProps) {
  return (
    <>
      <PageHeader title="Webhooks">
        <PageActionButton label="+ Add endpoint" isPrimary />
      </PageHeader>
      <div className="card">
        <TableRow columns={WEBHOOK_COLUMNS} isHeader>
          <span>Endpoint</span>
          <span>Events</span>
          <span>Status</span>
          <span>Success, 24h (%)</span>
          <span>Last Delivery</span>
          <span />
        </TableRow>
        {webhooks.map((webhook, index) => (
          <TableRow key={webhook.host} columns={WEBHOOK_COLUMNS} minHeight={56}>
            <PrimaryWithSecondary primary={webhook.host} secondary={webhook.path} />
            <PrimaryWithSecondary primary={webhook.events} secondary={webhook.sampleEvent} />
            {webhook.isHealthy ? <StatusDot label="Enabled" tone="active" /> : <StatusDot label="Failing" tone="bad" />}
            <span className={classNames('num', !webhook.isHealthy && 'bad')}>{webhook.successRate}</span>
            <span className="pend">{webhook.lastDelivery}</span>
            {webhook.isHealthy ? (
              <span className="pend">›</span>
            ) : (
              <button className="mini" type="button" onClick={() => onRetry(index)}>
                Retry
              </button>
            )}
          </TableRow>
        ))}
      </div>
    </>
  )
}
