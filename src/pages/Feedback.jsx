import Seo from '../components/common/Seo'
import PageHeader from '../components/common/PageHeader'
import Container from '../components/common/Container'
import EnquiryForm from '../components/common/EnquiryForm'

export default function Feedback() {
  return (
    <>
      <Seo title="Feedback" path="/feedback/" description="Send feedback or comments to JB Brothers, food processing machinery manufacturer in Ahmedabad, India." />
      <PageHeader title="Feedback" crumbs={[{ label: 'Feedback' }]} />
      <section className="section-y"><Container className="max-w-3xl">
        <EnquiryForm feedback header={<p className="mb-8 text-text-muted">Share your comments with us. Fields marked * are required.</p>} />
      </Container></section>
    </>
  )
}
