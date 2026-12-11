# W³EDM 语音展示页

直接双击 index.html 预览。网页使用论文的英文摘要和架构图，依次展示 Main concept、Dataset、Systems 和三个数据集的试听。没有外部依赖。

## 补样例：只改 samples.js 和 audio/

每个数据集预留两句。把有公开展示授权的音频放进 audio/，再到 samples.js 找到对应数据集和样例。各字段的写法：

- target：该条真实目标句，显示在 Transcription 后面。
- context：历史对话，可用 \n 表示换行；description：实际生成的情感描述。这两项可选，留空不会显示。
- reference：目标句的原始录音，例如 'audio/dailytalk-01-gt.wav'。
- tracks：同一句话的各系统合成音频，例如把 'W³EDM': '' 改为 'W³EDM': 'audio/dailytalk-01-w3edm.wav'。路径区分大小写，不能使用电脑上的绝对路径。

DailyTalk 预留三个基线和 W³EDM；IEMOCAP、EmotionTalk 只预留论文跨数据集评估中的 Ground Truth 和 W³EDM。网页不会把未提供的样例显示成真实录音。复制或删除 samples 数组中的一条记录即可改变样例数，编号自动更新。

## 发布

把 ZIP 解压后的 index.html、samples.js、audio/、assets/ 上传到仓库根目录。在 Settings → Pages 选 Deploy from a branch → main → /(root) → Save。不要只上传 ZIP。上线前逐一核对音频与目标句、系统标签是否对应，以及录音与图表的公开展示授权。
