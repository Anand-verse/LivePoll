// models/Poll.ts
const pollSchema = new mongoose.Schema({
  creator: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  title: { type: String, required: true },
  description: String,
  expiresAt: { type: Date, required: true },
  isAnonymous: { type: Boolean, default: true },
  isPublished: { type: Boolean, default: false },
  shareableLink: { type: String, unique: true }, // e.g., poll-abc123
  questions: [{
    text: { type: String, required: true },
    options: [{ text: String }],
    isMandatory: { type: Boolean, default: true },
    // We can add order/index if needed
  }]
}, { timestamps: true });

export default mongoose.model('Poll', pollSchema);
