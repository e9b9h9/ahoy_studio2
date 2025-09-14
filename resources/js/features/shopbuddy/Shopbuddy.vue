<script setup>
import ShopbuddyInput from './ShopbuddyInput.vue';
import ShopbuddyOutput from './ShopbuddyOutput.vue';
import { useShopbuddy } from './useShopbuddy.js';
import { useShopbuddyStore } from './shopbuddy.store.js';
import { watch, toRef, computed } from 'vue';

/**
 * Component Props
 * 
 * @prop {string} id - The identifier/prefix for this terminal instance
 *                     Default: '' (empty string)
 *                     This is displayed as the terminal prompt prefix
 *                     and used to identify which instance sent commands
 */
const props = defineProps({
  id: {
    type: String,
    default: ''
  }
});

const store = useShopbuddyStore();

// Get the current prefix from store, fallback to props.id
const currentPrefix = computed(() => store.getInitialPrefix(props.id));

// Import the message handler from the Shopbuddy composable
// Rename it to logMessage for clarity about its current function
const { handleMessage: logMessage } = useShopbuddy();

/**
 * Handle messages from the input component
 * 
 * This function is triggered when the user presses Enter in the input field.
 * It receives the message from ShopbuddyInput and passes it to the composable
 * along with the terminal's ID/prefix for processing.
 * 
 * @param {string} message - The text entered by the user
 */
const handleMessage = (message) => {
  // Pass the current prefix and message to the composable for processing
  // The prefix may contain command path (e.g., "notemate file-watcher start new")
  logMessage(currentPrefix.value, message);
};

</script>

<template>
    <!-- Main terminal container with dark theme styling -->
    <div class="flex flex-col h-full bg-gray-950 rounded-lg border border-gray-800">
        <!-- Output area - takes up remaining space with flex-1 -->
        <div class="flex-1 p-3">
            <!-- Displays command history and responses -->
            <ShopbuddyOutput :instance-id="props.id" />
        </div>
        
        <!-- Input area - fixed at bottom with border separator -->
        <div class="p-3 border-t border-gray-800">
            <!-- 
                Input component with:
                - :prefix - Shows the terminal identifier (e.g., "notemate")
                - @message - Listens for Enter key press and emits the entered text
            -->
            <ShopbuddyInput :prefix="currentPrefix" @message="handleMessage" />
        </div>
    </div>
</template>