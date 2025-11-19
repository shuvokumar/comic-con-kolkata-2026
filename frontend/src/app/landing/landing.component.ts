import { Component } from '@angular/core';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [],
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.css'
})
export class LandingComponent {
  itinerary = [
    {
      date: 'FEB 10',
      events: [
        { time: '10:00 AM', title: 'Opening Ceremony: The Multiverse Unfolds', desc: 'Witness the ribbon cutting by a hologram of Stan Lee.' },
        { time: '01:00 PM', title: 'Panel: Why Villains Have More Fun', desc: 'Featuring the Joker, Thanos, and a very confused Doofenshmirtz.' },
        { time: '04:00 PM', title: 'Cosplay Workshop: Spandex & You', desc: 'Learn how to breathe while looking heroic.' }
      ]
    },
    {
      date: 'FEB 11',
      events: [
        { time: '11:00 AM', title: 'Live Demo: Lightsaber Safety 101', desc: 'Sponsored by the Skywalker Hand Replacement Clinic.' },
        { time: '02:00 PM', title: 'Keynote: "I am Groot"', desc: 'An inspiring 2-hour speech by Groot. Translation headsets provided.' },
        { time: '05:00 PM', title: 'Trivia: Obscure 80s Cartoons', desc: 'Win a lifetime supply of nostalgia.' }
      ]
    },
    {
      date: 'FEB 12',
      events: [
        { time: '10:30 AM', title: 'Meet & Greet: The Invisible Man', desc: 'He’s sitting right there. We promise.' },
        { time: '01:30 PM', title: 'Debate: Star Trek vs. Star Wars', desc: 'Security will be on high alert. Phasers set to stun.' },
        { time: '06:00 PM', title: 'Closing Party: The Infinity Gauntlet Gala', desc: 'Dance until half the universe disappears.' }
      ]
    }
  ];
}
