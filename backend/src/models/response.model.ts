// models/Response.ts
const responseSchema = new mongoose.Schema({
  poll: { type: mongoose.Schema.Types.ObjectId, ref: 'Poll' },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null }, // null if anonymous
  answers: [{
    questionIndex: Number,
    selectedOptionIndex: Number
  }],
  submittedAt: { type: Date, default: Date.now }
});

export default mongoose.model('Response', responseSchema);