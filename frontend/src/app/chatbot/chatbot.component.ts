import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-chatbot',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chatbot.component.html',
  styleUrl: './chatbot.component.css'
})
export class ChatbotComponent {
  isOpen = false;
  userMessage = '';
  messages: { text: string; isUser: boolean }[] = [
    { text: 'Hey there, hero! Need help navigating the multiverse?', isUser: false }
  ];

  toggleChat() {
    this.isOpen = !this.isOpen;
  }

  sendMessage() {
    if (!this.userMessage.trim()) return;

    // Add user message
    this.messages.push({ text: this.userMessage, isUser: true });
    const input = this.userMessage.toLowerCase();
    this.userMessage = '';

    // Simulate response delay
    setTimeout(() => {
      this.messages.push({ text: this.getResponse(input), isUser: false });
    }, 500);
  }

  getResponse(input: string): string {
    if (input.includes('ticket') || input.includes('price') || input.includes('cost')) {
      return 'Tickets are selling faster than Flash! Grab yours at the "Get Tickets" button above. Early bird gets the worm... or the vibranium.';
    }
    if (input.includes('location') || input.includes('where') || input.includes('venue')) {
      return 'We are at the Biswa Bangla Mela Prangan. Follow the bat-signal!';
    }
    if (input.includes('time') || input.includes('when') || input.includes('schedule')) {
      return 'Gates open at 10 AM sharp. Don\'t be late, or you might miss the opening portal!';
    }
    if (input.includes('cosplay') || input.includes('costume')) {
      return 'Cosplay is highly encouraged! Just remember: no real weapons, please. We don\'t want any accidental disintegrations.';
    }
    if (input.includes('guest') || input.includes('who')) {
      return 'Stan Lee (Hologram), The Joker, and Groot are confirmed! More surprises incoming.';
    }
    return 'I am just a simple bot, I didn\'t quite catch that. Try asking about tickets, location, or guests!';
  }
}
