import NumberedRow from '../common/NumberedRow'

export default function ExperiencePreviewList({ items }) {
  return (
    <div>
      {items.map((item, index) => (
        <NumberedRow key={item.id} index={index + 1} title={`${item.role}, ${item.org}`} meta={item.period} />
      ))}
    </div>
  )
}
