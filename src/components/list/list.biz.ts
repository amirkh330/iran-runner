import { useState } from 'react'
import { IListProps } from './list.type'

export default function useList(props: IListProps) {
  const [items] = useState(props.items ?? [])
  return { items }
}
