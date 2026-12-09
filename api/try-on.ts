import { configuredTryOn } from '../server/tryOn.js'
import { tryOnTransferLimit } from '../src/domain/tryOn.js'

export default configuredTryOn(process.env, {
  maxPhotoBytes: tryOnTransferLimit,
  binaryResult: true,
})
