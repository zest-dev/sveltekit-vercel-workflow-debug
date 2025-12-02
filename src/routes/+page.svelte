<script>
  import { onMount } from 'svelte';

  let data = '';

  onMount(async () => {
    const response = await fetch('/api/demo');
    const reader = response.body.getReader();
    const decoder = new TextDecoder();

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      data += decoder.decode(value);
    }
  });
</script>

<h1>Demo Stream</h1>
<pre>{data}</pre>