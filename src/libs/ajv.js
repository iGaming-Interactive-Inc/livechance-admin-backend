import Ajv from 'ajv'
import addFormats from 'ajv-formats'
import ajvKeywords from 'ajv-keywords'

const ajv = new Ajv({
  allErrors: true,
  removeAdditional: 'all',
  // Keep strict validation but allow union type syntax like ["string", "null"]
  strict: true,
  allowUnionTypes: true
})

addFormats(ajv)
ajvKeywords(ajv)

export default ajv
