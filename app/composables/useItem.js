import { createCommunicationManager } from '~/services/communicationManager'

export function useItem(id) {
  const communicationManager = createCommunicationManager()

  return useAsyncData(`item-${id}`, () => communicationManager.getItemById(id))
}
